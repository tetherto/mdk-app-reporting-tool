import { readFileSync } from "node:fs";
import { join } from "node:path";

import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { z } from "zod";

import { callOn, exportOf, isFunction, isRecord, type PluginFn, repoRoot } from "./plugin-module";

// The mock market is only worth having if the real market worker reads it as
// it reads mempool.space, and if what it serves agrees with the pool's
// payouts. The worker's own handlers run here against the mock, loaded with
// MDK's createInstance as WorkerRuntimeV2 loads them.

const createMarketServer = exportOf("dev/mock-site/market.js", "createMarketServer");
const createInstance = exportOf("node_modules/@tetherto/mdk-worker", "createInstance");
const simNumber =
  (name: string) =>
  (...args: unknown[]): number =>
    Number(exportOf("dev/mock-site/sim.js", name)(...args));
const networkHashrateEhs = simNumber("networkHashrateEhs");
const feePerBlockBtc = simNumber("feePerBlockBtc");
const btcPriceUsd = simNumber("btcPriceUsd");
const payouts = exportOf("dev/mock-site/sim.js", "payouts");

const SUBSIDY_BTC = 3.125;
const DAY = 24 * 60 * 60 * 1000;
const WORKER_DIR = join(repoRoot, "workers", "mempool");

const contractSchema = z.object({
  capabilities: z.object({
    telemetry: z.array(z.object({ name: z.string(), handler: z.string() })),
  }),
});
const priceSchema = z.object({ ts: z.number(), usd: z.number() });
const pricesSchema = z.array(priceSchema);
const hashratesSchema = z.array(z.object({ ts: z.number(), hashrateHs: z.number() }));
const hashpricesSchema = z.array(
  z.object({ ts: z.number(), btcPerPhsDay: z.number(), usdPerPhsDay: z.number().nullable() }),
);
const feeSharesSchema = z.array(z.object({ ts: z.number(), feeShare: z.number() }));
const feeRatesSchema = z.array(z.object({ ts: z.number(), feeRateSatsVb: z.number() }));
const payoutsSchema = z.array(
  z.object({ amountBtc: z.number(), subsidyBtc: z.number(), feeBtc: z.number() }),
);

let server: unknown;
let channels: Map<string, PluginFn>;

beforeAll(async () => {
  server = createMarketServer();
  const baseUrl = String(await callOn(server, "listen", { host: "127.0.0.1", port: 0 }));
  const contract = contractSchema.parse(
    JSON.parse(readFileSync(join(WORKER_DIR, "mdk-contract.json"), "utf8")),
  );
  const instance = createInstance({
    dir: WORKER_DIR,
    entries: {
      telemetry: Object.fromEntries(
        contract.capabilities.telemetry.map((t) => [t.name, t.handler]),
      ),
    },
    device: { id: "mempool", opts: { baseUrl } },
  });
  const telemetry = isRecord(instance) ? instance.telemetry : undefined;
  if (!(telemetry instanceof Map)) throw new Error("createInstance returned no telemetry");
  channels = new Map();
  for (const [name, fn] of telemetry) if (isFunction(fn)) channels.set(String(name), fn);
});

afterAll(async () => {
  await callOn(server, "close");
});

const pull = (channel: string, params: unknown = {}) => {
  const fn = channels.get(channel);
  if (fn === undefined) throw new Error(`the worker has no ${channel} channel`);
  return fn(params);
};

// Three complete UTC days before today.
const today = Math.floor(Date.now() / DAY) * DAY;
const days = [today - 3 * DAY, today - 2 * DAY, today - DAY];
const range = { start: days[0], end: today - 1 };

describe("the market worker on the mock market", () => {
  it("reads every channel it declares", async () => {
    expect(priceSchema.parse(await pull("price")).usd).toBeGreaterThan(0);
    expect(pricesSchema.parse(await pull("price_history", range)).length).toBeGreaterThan(0);
    const daily = ["network_hashrate", "hashprice", "fee_share", "fee_rate"];
    const counts = await Promise.all(
      daily.map(async (channel) => [
        channel,
        z.array(z.unknown()).parse(await pull(channel, range)).length,
      ]),
    );
    expect(Object.fromEntries(counts)).toEqual(
      Object.fromEntries(daily.map((channel) => [channel, days.length])),
    );
  });

  it("serves the simulation's network hashrate and price", async () => {
    const hashrates = hashratesSchema.parse(await pull("network_hashrate", range));
    expect(hashrates.map((h) => h.ts)).toEqual(days);
    for (const h of hashrates) expect(h.hashrateHs).toBe(networkHashrateEhs(h.ts) * 1e18);

    for (const p of pricesSchema.parse(await pull("price_history", range)))
      expect(p.usd).toBe(btcPriceUsd(p.ts));
  });

  it("gives a hashprice and fee share made of the figures the pool's payouts are", async () => {
    const hashprices = hashpricesSchema.parse(await pull("hashprice", range));
    const feeShares = feeSharesSchema.parse(await pull("fee_share", range));
    const rewardBtc = (day: number) => SUBSIDY_BTC + feePerBlockBtc(day);
    expect(hashprices.map((h) => h.ts)).toEqual(days);
    expect(feeShares.map((f) => f.ts)).toEqual(days);
    for (const h of hashprices) {
      // Rewards are served in whole sats, hence the tolerance.
      expect(h.btcPerPhsDay).toBeCloseTo(
        (144 * rewardBtc(h.ts)) / (networkHashrateEhs(h.ts) * 1000),
        10,
      );
      expect(h.usdPerPhsDay).not.toBeNull();
    }
    for (const f of feeShares)
      expect(f.feeShare).toBeCloseTo(feePerBlockBtc(f.ts) / rewardBtc(f.ts), 7);
    for (const f of feeRatesSchema.parse(await pull("fee_rate", range)))
      expect(f.feeRateSatsVb).toBeGreaterThan(0);
  });
});

describe("the simulation's pool payouts", () => {
  // The seeded history must not move by accident. Re-pinned when maintenance
  // became a fixed set of miners (declared in mdk.yaml), which moved the
  // fleet's hashrate and so its payouts.
  it.each([
    [Date.UTC(2026, 0, 15), 0.10725307, 0.10672453, 0.00052853],
    [Date.UTC(2026, 5, 1), 0.0967445, 0.09524366, 0.00150084],
    [Date.UTC(2026, 9, 20), 0.08832614, 0.08755173, 0.00077441],
  ])("are unchanged on %i", (day, amountBtc, subsidyBtc, feeBtc) => {
    const [p] = payoutsSchema.parse(payouts(day, day + DAY));
    expect(p).toMatchObject({ amountBtc, subsidyBtc, feeBtc });
  });
});
