import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { z } from "zod";

import { callOn, exportOf, isRecord, repoRoot } from "./plugin-module";

// Golden values: every report, at every granularity, against what the
// simulation says it should show (dev/mock-site/truth.js, which reads
// neither the reports nor the store's totals). Stores are seeded at a fixed
// present, for the mock site and for the edge-case preset, whose gaps,
// outages and daylight-saving days are where a report is likeliest to be off.

const openStore = exportOf("plugin/lib/store.js", "openStore");
const loadConfig = exportOf("plugin/lib/site-config.js", "loadConfig");
const seed = exportOf("dev/mock-site/seed.js", "seed");
const operationsReport = exportOf("plugin/lib/reports/operations.js", "operationsReport");
const consumptionReport = exportOf("plugin/lib/reports/consumption.js", "consumptionReport");
const financialsReport = exportOf("plugin/lib/reports/financials.js", "financialsReport");
const truthOf = (name: string) => exportOf("dev/mock-site/truth.js", name);
const expectedSamples = truthOf("expectedSamples");
const expectedPayouts = truthOf("expectedPayouts");
const operationsFigures = truthOf("operationsFigures");
const consumptionFigures = truthOf("consumptionFigures");
const payoutFigures = truthOf("payoutFigures");
const edgesOf = truthOf("edgesOf");
const bucketSpans = exportOf("plugin/lib/time.js", "bucketSpans");
const btcPriceUsd = exportOf("dev/mock-site/sim.js", "btcPriceUsd");

const HOUR = 60 * 60 * 1000;
const DAY = 24 * HOUR;
// A fixed present, in the past so the simulation's payouts are all paid.
const NOW = Date.UTC(2026, 10, 20, 13, 37);
const HISTORY_DAYS = 200;

const minerRowSchema = z.object({
  ts: z.number(),
  unit: z.string(),
  interval_s: z.number(),
  total: z.number(),
  low: z.number(),
  normal: z.number(),
  high: z.number(),
  sleep: z.number(),
  error: z.number(),
  offline: z.number(),
  maintenance: z.number(),
  hashrate_ths: z.number(),
  power_w: z.number(),
  mining_power_w: z.number(),
});
const figuresSchema = z.object({
  coveredSec: z.number(),
  hashrateThs: z.number(),
  hashrateThsByUnit: z.record(z.string(), z.number()),
  powerW: z.number(),
  efficiencyWThs: z.number().nullable(),
  energyMWh: z.number(),
  miners: z.number(),
  status: z.record(z.string(), z.number()),
});
const cutSchema = z.object({
  site: z.number().nullable(),
  byUnit: z.record(z.string(), z.number().nullable()),
});
const operationsBucketSchema = z.object({
  ts: z.number(),
  coveredSec: z.number(),
  hashrateThs: cutSchema,
  powerW: cutSchema,
  efficiencyWThs: cutSchema,
  energyMWh: z.number(),
  miners: z.number(),
  status: z.record(z.string(), z.number()),
});
const operationsSchema = z.object({ buckets: z.array(operationsBucketSchema) });
const consumptionSchema = z.object({
  siteMeter: z.object({ id: z.string() }).nullable(),
  buckets: z.array(
    z.object({
      ts: z.number(),
      byMeter: z.record(z.string(), z.number().nullable()),
      siteMeterMWh: z.number().nullable(),
    }),
  ),
});
const financialsSchema = z.object({
  buckets: z.array(
    z.object({
      ts: z.number(),
      payouts: z.number(),
      btc: z.number().nullable(),
      poolFeeBtc: z.number().nullable(),
      revenueUsd: z.number().nullable(),
    }),
  ),
});
const payoutFiguresSchema = z.object({
  payouts: z.number(),
  btc: z.number(),
  poolFeeBtc: z.number().nullable(),
  revenueUsd: z.number().nullable(),
});

type Site = {
  store: unknown;
  config: unknown;
  edges: unknown;
  timezone: string;
  times: { ts: number; intervalS: number }[];
  minerRows: unknown[];
  meterRows: unknown[];
  payouts: unknown[];
  prices: { ts: number; usd: number }[];
};

const dirs: string[] = [];
const sites: Site[] = [];

/** A store seeded at NOW with `preset`, and what the simulation says it holds. */
async function seededSite(stackDir: string, siteConfig: string, preset: string): Promise<Site> {
  const shared = stackDir === "." ? "./" : "../";
  const config = loadConfig(
    {
      siteConfig: `${shared}config/${siteConfig}`,
      catalogue: `${shared}config/hardware-catalogue.json`,
      historyDays: HISTORY_DAYS,
    },
    join(repoRoot, "dev", stackDir),
  );
  const site = isRecord(config) && isRecord(config.site) ? config.site : {};
  const timezone = String(site.timezone);
  const dir = mkdtempSync(join(tmpdir(), "reporting-golden-"));
  dirs.push(dir);
  const store = openStore(dir, { timezone });
  await seed({ store, config }, { preset, now: NOW });
  // The market as the collector stores it from the mock market: hourly prices.
  const first = NOW - (HISTORY_DAYS + 1) * DAY;
  const prices = [];
  for (let ts = Math.floor(first / HOUR) * HOUR; ts < NOW; ts += HOUR)
    prices.push({ ts, usd: Number(btcPriceUsd(ts)) });
  callOn(store, "writePrices", prices);

  const meta = (key: string) => callOn(store, "getMeta", key);
  const edges = edgesOf(meta);
  const rows = z.array(minerRowSchema).parse(callOn(store, "minerSamples", 0, NOW));
  const times = [...new Map(rows.map((r) => [r.ts, r.interval_s])).entries()].map(
    ([ts, intervalS]) => ({ ts, intervalS }),
  );
  const expected = z
    .object({ minerRows: z.array(z.unknown()), meterRows: z.array(z.unknown()) })
    .parse(expectedSamples(times, edges));
  const historyStart = Math.min(...times.map((t) => t.ts));
  const payouts = z.array(z.unknown()).parse(expectedPayouts(historyStart, NOW, edges));
  return { store, config, edges, timezone, times, ...expected, payouts, prices };
}

beforeAll(async () => {
  sites.push(await seededSite(".", "site.json", "default"));
  sites.push(await seededSite("edge", "site.edge.json", "edge-cases"));
}, 180_000);

afterAll(() => {
  for (const s of sites) callOn(s.store, "close");
  for (const d of dirs) rmSync(d, { recursive: true, force: true });
});

const RANGES = [
  { granularity: "hour", start: NOW - 7 * DAY },
  { granularity: "day", start: NOW - 90 * DAY },
  { granularity: "week", start: NOW - HISTORY_DAYS * DAY },
  { granularity: "month", start: NOW - HISTORY_DAYS * DAY },
] as const;

const PRESETS = ["default", "edge-cases"] as const;
const CASES = PRESETS.flatMap((preset, site) =>
  RANGES.map((r) => ({ preset, site, granularity: r.granularity, start: r.start, end: NOW })),
);

/** A seeded site, by its index in `sites`. */
function siteAt(i: number): Site {
  const s = sites[i];
  if (s === undefined) throw new Error(`no seeded site ${i}`);
  return s;
}

/**
 * Where a report's value differs from the simulation's once rounded as the
 * report rounds it (`dp`): a line naming it, else null.
 */
function differs(
  what: string,
  actual: number | null | undefined,
  expected: number | null | undefined,
  dp: number,
): string | null {
  const a = actual ?? null;
  const e = expected ?? null;
  if (a === null || e === null) return a === e ? null : `${what}: ${a} vs ${e}`;
  return Math.abs(a - e) <= 0.5 * 10 ** -dp + 1e-9 ? null : `${what}: ${a} vs ${e}`;
}

const spansOf = (c: (typeof CASES)[number], timezone: string) =>
  bucketSpans(c.start, c.end, c.granularity, timezone);

describe.each(CASES)("$preset site, $granularity buckets", (c) => {
  const range = () => ({ start: c.start, end: c.end, granularity: c.granularity });

  it("operations: hashrate, power, efficiency, energy, miners and status", () => {
    const s = siteAt(c.site);
    const report = operationsSchema.parse(operationsReport(s.store, s.config, range()));
    const expected = operationsFigures(s.minerRows, s.times, spansOf(c, s.timezone));
    if (!(expected instanceof Map)) throw new Error("operationsFigures returned no Map");
    expect(report.buckets.map((b) => b.ts)).toEqual(
      [...expected.keys()].filter((k) => k !== "summary").sort((a, b) => a - b),
    );
    const diffs = report.buckets.flatMap((b) => {
      const e = figuresSchema.parse(expected.get(b.ts));
      const at = new Date(b.ts).toISOString();
      return [
        differs(`${at} covered`, b.coveredSec, e.coveredSec, 0),
        differs(`${at} hashrate`, b.hashrateThs.site, e.hashrateThs, 2),
        ...Object.entries(e.hashrateThsByUnit).map(([unit, ths]) =>
          differs(`${at} hashrate ${unit}`, b.hashrateThs.byUnit[unit], ths, 2),
        ),
        differs(`${at} power`, b.powerW.site, e.powerW, 2),
        differs(`${at} efficiency`, b.efficiencyWThs.site, e.efficiencyWThs, 3),
        differs(`${at} energy`, b.energyMWh, e.energyMWh, 4),
        differs(`${at} miners`, b.miners, e.miners, 1),
        ...Object.entries(e.status).map(([status, n]) =>
          differs(`${at} ${status}`, b.status[status], n, 1),
        ),
      ].filter((d) => d !== null);
    });
    expect(diffs).toEqual([]);
  });

  it("consumption: energy per meter", () => {
    const s = siteAt(c.site);
    const report = consumptionSchema.parse(consumptionReport(s.store, s.config, range()));
    const expected = consumptionFigures(s.meterRows, spansOf(c, s.timezone));
    if (!(expected instanceof Map)) throw new Error("consumptionFigures returned no Map");
    const siteMeter = report.siteMeter?.id ?? null;
    const diffs = report.buckets.flatMap((b) => {
      const e = z.record(z.string(), z.number()).parse(expected.get(b.ts) ?? {});
      const at = new Date(b.ts).toISOString();
      return [
        ...Object.entries(b.byMeter).map(([meter, mwh]) =>
          differs(`${at} ${meter}`, mwh, e[meter], 4),
        ),
        siteMeter === null ? null : differs(`${at} site meter`, b.siteMeterMWh, e[siteMeter], 4),
      ].filter((d) => d !== null);
    });
    expect(diffs).toEqual([]);
  });

  it("financials: payouts, BTC, pool fee and revenue at the payout day's price", () => {
    const s = siteAt(c.site);
    const report = financialsSchema.parse(financialsReport(s.store, s.config, range(), NOW));
    const expected = payoutFigures(s.payouts, s.prices, spansOf(c, s.timezone));
    if (!(expected instanceof Map)) throw new Error("payoutFigures returned no Map");
    const none = { payouts: 0, btc: 0, poolFeeBtc: 0, revenueUsd: 0 };
    const diffs = report.buckets.flatMap((b) => {
      // A bucket with samples but no payout reports zeros.
      const raw: unknown = expected.get(b.ts);
      const e = raw === undefined ? none : payoutFiguresSchema.parse(raw);
      const at = new Date(b.ts).toISOString();
      return [
        differs(`${at} payouts`, b.payouts, e.payouts, 0),
        differs(`${at} BTC`, b.btc, e.btc, 8),
        differs(`${at} pool fee`, b.poolFeeBtc, e.poolFeeBtc, 8),
        differs(`${at} revenue`, b.revenueUsd, e.revenueUsd, 2),
      ].filter((d) => d !== null);
    });
    expect(diffs).toEqual([]);
  });
});

describe("the edge-case site's days, in America/New_York", () => {
  const dayReport = () => {
    const s = siteAt(1);
    return operationsSchema.parse(
      operationsReport(s.store, s.config, {
        start: NOW - HISTORY_DAYS * DAY,
        end: NOW,
        granularity: "day",
      }),
    );
  };
  const coveredOn = (date: string) =>
    dayReport().buckets.find((b) => new Date(b.ts).toISOString().startsWith(date))?.coveredSec;

  it("counts 25 hours on the day daylight saving ends", () => {
    // That day starts at 04:00 UTC (EDT) and the next at 05:00 UTC (EST).
    expect(coveredOn("2026-11-01T04")).toBe(25 * 3600);
  });

  it("counts every other whole day as 24 hours, except where a gap removes samples", () => {
    const s = siteAt(1);
    const edges = z
      .object({ sampleGaps: z.array(z.object({ start: z.number(), end: z.number() })) })
      .parse(s.edges);
    const touchesGap = (ts: number) =>
      edges.sampleGaps.some((g) => g.start < ts + 25 * HOUR && g.end > ts);
    const odd = dayReport()
      .buckets.slice(1, -1)
      .filter((b) => b.coveredSec !== 24 * 3600 && !touchesGap(b.ts))
      .map((b) => [new Date(b.ts).toISOString(), b.coveredSec]);
    expect(odd).toEqual([["2026-11-01T04:00:00.000Z", 25 * 3600]]);
  });
});
