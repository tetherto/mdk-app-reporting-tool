import { describe, expect, it } from "vitest";
import { z } from "zod";

import { callOn, exportOf, isRecord } from "./plugin-module";

// The collector against a stub MDK client: how it reads workers it cannot
// describe yet, how it counts devices, how often a refresh pulls the fleet,
// and how it reads a pool's payouts.

const createCollector = exportOf("plugin/lib/collector.js", "createCollector");
const openStore = exportOf("plugin/lib/store.js", "openStore");
const parseCatalogue = exportOf("plugin/lib/site-config.js", "parseCatalogue");

const DAY = 24 * 60 * 60 * 1000;

const latestSchema = z.array(
  z.object({ unit: z.string(), total: z.number(), hashrate_ths: z.number() }),
);
const payoutSchema = z.array(
  z.object({
    id: z.string(),
    ts: z.number(),
    amount_btc: z.number(),
    pool_fee_btc: z.number().nullable(),
  }),
);

type Unit = {
  id: string;
  name: string;
  workers: string[];
  devices: string[];
  model: string | null;
};

/** A client with one worker of two miners and, optionally, a pool. */
function stubClient(
  options: {
    capabilityFailures?: number;
    noCapabilities?: boolean;
    pool?: unknown;
    // The miner worker's `list` answer; unset, it serves no cache.
    things?: unknown[];
  } = {},
) {
  const calls = { capabilities: 0, metrics: 0, lists: 0 };
  let failures = options.capabilityFailures ?? 0;
  const client = {
    getStatus: async () => ({
      workers: [
        { workerId: "w1", state: "RUNNING", healthState: "OK", deviceIds: ["d1", "d2"] },
        { workerId: "pool", state: "RUNNING", healthState: "OK", deviceIds: ["ocean"] },
      ],
    }),
    getCapabilities: async () => {
      calls.capabilities += 1;
      if (failures > 0) {
        failures -= 1;
        throw new Error("ERR_TIMEOUT");
      }
      if (options.noCapabilities === true) return {};
      return { capabilities: { telemetry: [{ name: "hashrate_rt", unit: "GH/s" }] } };
    },
    pullTelemetry: async (_device: string, channel: unknown) => {
      if (channel === "metrics") {
        calls.metrics += 1;
        return { metrics: { hashrate_rt: 100_000, power: 3000, status: "mining" } };
      }
      if (isRecord(channel) && channel.type === "list") {
        // As MDK's worker answers it: addressed to a device, the list is that device only.
        calls.lists += 1;
        if (_device === "ocean" || options.things === undefined)
          throw new Error("ERR_TELEMETRY_TYPE_UNKNOWN: list");
        return { things: options.things.filter((t) => isRecord(t) && t.id === _device) };
      }
      return options.pool ?? {};
    },
    // A worker-scoped query, no device addressed: the worker's whole list, by worker.
    pullWorkerQuery: async (query: { workers: string[]; type: string }) => {
      if (query.type !== "list") throw new Error(`ERR_UNEXPECTED_QUERY: ${query.type}`);
      calls.lists += 1;
      const workerId = query.workers[0] ?? "";
      if (workerId !== "w1" || options.things === undefined)
        return { workers: {}, errors: { [workerId]: "ERR_TELEMETRY_TYPE_UNKNOWN: list" } };
      return { workers: { [workerId]: { things: options.things } } };
    },
  };
  return { client, calls };
}

/** A collector on an in-memory store, with every log line kept. */
function collectorFor(
  client: unknown,
  units: Unit[],
  pool: { device: string } | null = null,
  liveFallback = true,
) {
  const store = openStore();
  const logs: string[] = [];
  const log = (...args: unknown[]) => logs.push(args.map(String).join(" "));
  const collector = createCollector({
    client,
    store,
    logger: { debug: log, info: log, warn: log, error: log },
    config: {
      miningUnits: units,
      meters: [],
      pool,
      market: null,
      catalogue: parseCatalogue({ models: [] }),
      sampleIntervalSec: 60,
      historyDays: 30,
      liveFallback,
    },
  });
  return { store, collector, logs };
}

const unit = (id: string, workers: string[], devices: string[] = []): Unit => ({
  id,
  name: id,
  workers,
  devices,
  model: null,
});

const latest = (store: unknown) => latestSchema.parse(callOn(store, "latestMinerSamples"));

const snapThing = (id: string, mhs5m: number) => ({
  id,
  last: {
    ts: 1,
    snap: {
      stats: { status: "mining", power_w: 7_000, hashrate_mhs: { t_5m: mhs5m } },
      config: {},
    },
  },
});

const statusSchema = z.array(
  z.object({ total: z.number(), offline: z.number(), maintenance: z.number() }),
);

const rollupSchema = z.array(
  z.object({
    total: z.number(),
    offline: z.number(),
    normal: z.number(),
    maintenance: z.number(),
    hashrate_ths: z.number(),
    power_w: z.number(),
    mining_power_w: z.number(),
  }),
);

describe("collector, maintenance", () => {
  // d2 is never collected: its worker stops polling a miner in maintenance.
  const things = [snapThing("d1", 290_000_000), { id: "d2", last: {} }];

  it("counts a miner the Kernel's device metadata puts in maintenance as maintenance, not offline", async () => {
    const { client } = stubClient({ things });
    const queries: unknown[] = [];
    const queryDevices = async (req: unknown) => {
      queries.push(req);
      return { devices: [{ deviceId: "d2" }] };
    };
    const { store, collector } = collectorFor(
      Object.assign(client, { queryDevices }),
      [unit("mu-1", ["w1"])],
      null,
      false,
    );

    await callOn(collector, "sampleNow");
    expect(queries).toEqual([
      {
        query: { "metadata.container": "maintenance" },
        fields: { deviceId: 1 },
      },
    ]);
    expect(statusSchema.parse(callOn(store, "latestMinerSamples"))[0]).toEqual(
      expect.objectContaining({ total: 2, offline: 0, maintenance: 1 }),
    );
  });

  it("counts a maintenance miner that still hashes as maintenance, with its hashrate and power", async () => {
    const { client } = stubClient({ things });
    const queryDevices = async () => ({ devices: [{ deviceId: "d1" }] });
    const { store, collector } = collectorFor(
      Object.assign(client, { queryDevices }),
      [unit("mu-1", ["w1"])],
      null,
      false,
    );

    await callOn(collector, "sampleNow");
    expect(rollupSchema.parse(callOn(store, "latestMinerSamples"))[0]).toEqual(
      expect.objectContaining({
        total: 2,
        offline: 1,
        normal: 0,
        maintenance: 1,
        hashrate_ths: 290,
        power_w: 7_000,
        mining_power_w: 7_000,
      }),
    );
  });

  it("reads it offline, and warns once, when the Kernel can't answer the metadata query", async () => {
    const { client } = stubClient({ things });
    const queryDevices = async () => ({ error: "ERR_KERNEL_ACTION_FORBIDDEN" });
    const { store, collector, logs } = collectorFor(
      Object.assign(client, { queryDevices }),
      [unit("mu-1", ["w1"])],
      null,
      false,
    );

    await callOn(collector, "sampleNow");
    await callOn(collector, "sampleNow");
    expect(statusSchema.parse(callOn(store, "latestMinerSamples"))[0]).toEqual(
      expect.objectContaining({ total: 2, offline: 1, maintenance: 0 }),
    );
    expect(logs.filter((l) => l.includes("device metadata unavailable")).length).toBe(1);
  });
});

describe("collector, worker cache", () => {
  it("reads every miner from one cached list per worker, never pulling a device", async () => {
    const { client, calls } = stubClient({
      things: [snapThing("d1", 290_000_000), snapThing("d2", 300_000_000)],
    });
    const { store, collector } = collectorFor(client, [unit("mu-1", ["w1"])], null, false);

    await callOn(collector, "sampleNow");
    expect(calls).toMatchObject({ metrics: 0, lists: 1, capabilities: 0 });
    expect(latest(store)[0]).toMatchObject({ total: 2, hashrate_ths: 590 });
  });

  it("counts a miner never collected as offline", async () => {
    const { client } = stubClient({
      things: [snapThing("d1", 290_000_000), { id: "d2", last: {} }],
    });
    const { store, collector } = collectorFor(client, [unit("mu-1", ["w1"])], null, false);

    await callOn(collector, "sampleNow");
    expect(latest(store)[0]).toMatchObject({ total: 2, hashrate_ths: 290 });
  });

  it("counts a miner its worker's list leaves out as offline, logs it once and marks /site degraded", async () => {
    const things = [snapThing("d1", 290_000_000)];
    const { client } = stubClient({ things });
    const { store, collector, logs } = collectorFor(client, [unit("mu-1", ["w1"])], null, false);
    const site = exportOf("plugin/controllers/site.js");
    const setContext = exportOf("plugin/lib/context.js", "set");
    const collectorOf = z.object({
      collector: z.object({
        status: z.string(),
        lastError: z.string().nullable(),
        missingDevices: z.number(),
        warning: z.string().nullable(),
      }),
    });

    await callOn(collector, "sampleNow");
    await callOn(collector, "sampleNow");
    expect(latest(store)[0]).toMatchObject({ total: 2, hashrate_ths: 290 });
    expect(logs.filter((l) => l.includes("list left out") && l.endsWith("w1 1 2 d2")).length).toBe(
      1,
    );

    setContext({
      config: {
        site: { name: "s", timezone: "UTC" },
        miningUnits: [],
        meters: [],
        catalogue: parseCatalogue({ models: [] }),
        sampleIntervalSec: 60,
      },
      store,
      collector,
    });
    const degraded = collectorOf.parse(await site({})).collector;
    expect(degraded).toMatchObject({ status: "degraded", lastError: null, missingDevices: 1 });
    expect(degraded.warning).toContain("worker w1 left out 1 of 2 (d2)");

    things.push(snapThing("d2", 300_000_000));
    await callOn(collector, "sampleNow");
    expect(logs.filter((l) => l.includes("lists all its devices again")).length).toBe(1);
    expect(collectorOf.parse(await site({})).collector).toMatchObject({
      status: "ok",
      missingDevices: 0,
      warning: null,
    });

    // A failed sample is an error, not a degraded one: the last sample's missing devices are cleared.
    things.pop();
    await callOn(collector, "sampleNow");
    expect(collectorOf.parse(await site({})).collector).toMatchObject({ status: "degraded" });
    const getStatus = client.getStatus;
    client.getStatus = async () => {
      throw new Error("ERR_MDK_CLIENT_UNAVAILABLE: CHANNEL_DESTROYED");
    };
    await callOn(collector, "sampleNow");
    expect(collectorOf.parse(await site({})).collector).toMatchObject({
      status: "error",
      missingDevices: 0,
      warning: null,
    });
    client.getStatus = getStatus;
  });

  it("does not say a worker lists all its devices again when it stops serving a list", async () => {
    const things = [snapThing("d1", 290_000_000)];
    const { client } = stubClient({ things });
    const { collector, logs } = collectorFor(client, [unit("mu-1", ["w1"])], null, false);

    await callOn(collector, "sampleNow");
    expect(logs.some((l) => l.includes("list left out"))).toBe(true);

    const pullWorkerQuery = client.pullWorkerQuery;
    client.pullWorkerQuery = async () => {
      throw new Error("ERR_TIMEOUT");
    };
    await callOn(collector, "sampleNow");
    expect(logs.some((l) => l.includes("lists all its devices again"))).toBe(false);
    expect(logs.some((l) => l.includes("serves no cached readings"))).toBe(true);
    client.pullWorkerQuery = pullWorkerQuery;
  });

  it("leaves a worker without a cache offline unless liveFallback is on, and says so once", async () => {
    const { client, calls } = stubClient();
    const { store, collector, logs } = collectorFor(client, [unit("mu-1", ["w1"])], null, false);

    await callOn(collector, "sampleNow");
    await callOn(collector, "sampleNow");
    expect(calls.metrics).toBe(0);
    expect(latest(store)[0]).toMatchObject({ total: 2, hashrate_ths: 0 });
    expect(logs.filter((l) => l.includes("serves no cached readings")).length).toBe(1);
  });
});

describe("collector, live fallback", () => {
  it("asks again for capabilities it could not get, instead of keeping the defaults", async () => {
    // Both miners ask during the first sample, and both fail.
    const { client, calls } = stubClient({ capabilityFailures: 2 });
    const { store, collector } = collectorFor(client, [unit("mu-1", ["w1"])]);

    await callOn(collector, "sampleNow");
    // Without the contract, GH/s were read as TH/s: 100 000 TH/s per miner.
    expect(latest(store)[0]?.hashrate_ths).toBe(200_000);

    await callOn(collector, "sampleNow");
    expect(latest(store)[0]?.hashrate_ths).toBe(200);
    const asked = calls.capabilities;
    await callOn(collector, "sampleNow");
    expect(calls.capabilities).toBe(asked);
  });

  it("keeps the defaults for a worker that answers with no capabilities, without asking again", async () => {
    const { client, calls } = stubClient({ noCapabilities: true });
    const { store, collector } = collectorFor(client, [unit("mu-1", ["w1"])]);

    await callOn(collector, "sampleNow");
    expect(latest(store)[0]?.hashrate_ths).toBe(200_000);
    const asked = calls.capabilities;
    await callOn(collector, "sampleNow");
    await callOn(collector, "sampleNow");
    expect(calls.capabilities).toBe(asked);
  });

  it("counts a device two mining units claim in the first one only, and says so once", async () => {
    const { client } = stubClient();
    const { store, collector, logs } = collectorFor(client, [
      unit("mu-1", ["w1"]),
      unit("mu-2", [], ["d1"]),
    ]);

    await callOn(collector, "sampleNow");
    await callOn(collector, "sampleNow");
    expect(latest(store).reduce((n, r) => n + r.total, 0)).toBe(2);
    expect(logs.filter((l) => l.includes("d1")).length).toBe(1);
  });

  it("answers a refresh right after a sample with that sample", async () => {
    const { client, calls } = stubClient();
    const { collector } = collectorFor(client, [unit("mu-1", ["w1"])]);

    await callOn(collector, "sampleNow");
    const pulled = calls.metrics;
    await callOn(collector, "refresh");
    expect(calls.metrics).toBe(pulled);

    const state = isRecord(collector) ? collector.state : undefined;
    if (!isRecord(state)) throw new Error("no state");
    state.lastSampleAt = Date.now() - 60_000;
    await callOn(collector, "refresh");
    expect(calls.metrics).toBeGreaterThan(pulled);
  });

  it("reads the pool's transactions as payouts, skipping malformed rows", async () => {
    const ts = Math.floor((Date.now() - DAY) / 1000);
    const { client } = stubClient({
      pool: {
        value: [
          {
            ts,
            transactions: [
              {
                block_hash: "b1",
                ts,
                satoshis_net_earned: 1_000_000,
                fees_collected_satoshis: 20_000,
              },
              { block_hash: "b2", ts, satoshis_net_earned: 500_000 },
              { block_hash: "b3", ts: "yesterday", satoshis_net_earned: 1 },
              null,
            ],
          },
        ],
      },
    });
    const { store, collector } = collectorFor(client, [unit("mu-1", ["w1"])], { device: "ocean" });

    await callOn(collector, "sampleNow");
    await callOn(collector, "settled");
    const payouts = payoutSchema.parse(callOn(store, "payouts", 0, Date.now()));
    expect(payouts).toEqual([
      { id: "b1", ts: ts * 1000, amount_btc: 0.01, pool_fee_btc: 0.0002 },
      { id: "b2", ts: ts * 1000, amount_btc: 0.005, pool_fee_btc: null },
    ]);
  });

  it("marks the pool unwired when the Kernel answers an empty body", async () => {
    const { client } = stubClient({ pool: {} });
    const { collector, logs } = collectorFor(client, [unit("mu-1", ["w1"])], { device: "ocean" });

    await callOn(collector, "sampleNow");
    await callOn(collector, "settled");
    const state = isRecord(collector) ? collector.state : undefined;
    const sources = isRecord(state) ? state.sources : undefined;
    expect(isRecord(sources) && sources.pool).toBe(false);
    expect(logs.some((l) => l.includes("ERR_POOL_NO_RESPONSE"))).toBe(true);
  });

  it("keeps a wired pool's sync error until it answers again", async () => {
    const { client } = stubClient({ pool: { value: [] } });
    const pull = client.pullTelemetry;
    let failing = true;
    client.pullTelemetry = async (device: string, channel: unknown) => {
      if (device === "ocean" && failing)
        throw new Error("ERR_MDK_CLIENT_UNAVAILABLE: CHANNEL_DESTROYED");
      return pull(device, channel);
    };
    const { collector } = collectorFor(client, [unit("mu-1", ["w1"])], { device: "ocean" });
    const state = isRecord(collector) && isRecord(collector.state) ? collector.state : {};
    const errors = () => (isRecord(state.sourceErrors) ? state.sourceErrors : {});

    await callOn(collector, "sampleNow");
    await callOn(collector, "settled");
    expect(errors().pool).toBe("ERR_MDK_CLIENT_UNAVAILABLE: CHANNEL_DESTROYED");
    expect(errors().market).toBeNull();

    failing = false;
    // Due now rather than after the retry delay.
    state.lastSyncAt = 0;
    await callOn(collector, "sampleNow");
    await callOn(collector, "settled");
    expect(errors().pool).toBeNull();
  });

  it("reports no sync error for a pool whose worker isn't discovered: that is unwired", async () => {
    const { client } = stubClient();
    const { collector } = collectorFor(client, [unit("mu-1", ["w1"])], { device: "absent" });

    await callOn(collector, "sampleNow");
    await callOn(collector, "settled");
    const state = isRecord(collector) && isRecord(collector.state) ? collector.state : {};
    expect(state.sourceErrors).toEqual({ pool: null, market: null });
  });
});
