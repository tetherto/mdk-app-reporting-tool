import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { z } from "zod";

import { callOn, exportOf, repoRoot } from "./plugin-module";

// The dev/edge stack's history: each edge of the preset lands where
// presets.js places it, and nowhere else, and a store keeps the history it
// was first seeded with.

const openStore = exportOf("plugin/lib/store.js", "openStore");
const loadConfig = exportOf("plugin/lib/site-config.js", "loadConfig");
const seed = exportOf("dev/mock-site/seed.js", "seed");
const seedEdgeCases = exportOf("dev/mock-site/seed-edge-cases.js", "seed");
const presetEdges = exportOf("dev/mock-site/presets.js", "presetEdges");

const HOUR = 60 * 60 * 1000;
const DAY = 24 * HOUR;
// Long enough for every edge, the oldest being Cost Input five months back.
const HISTORY_DAYS = 200;

const window = z.object({ start: z.number(), end: z.number() });
const edgesSchema = z.object({
  anchor: z.number(),
  unitDark: window.extend({ unit: z.string() }),
  massError: window.extend({ unit: z.string(), share: z.number() }),
  curtailment: window,
  commissioned: z.object({ unit: z.string(), at: z.number() }),
  meterGap: window.extend({ meter: z.string() }),
  sampleGaps: z.array(window),
  noPayoutDays: z.array(z.number()),
  zeroPayoutDays: z.array(z.number()),
  noPoolFee: window,
  costs: z.object({
    emptyMonthsBefore: z.array(z.number()),
    energyOnlyMonthsBefore: z.array(z.number()),
  }),
});
const minerRowsSchema = z.array(
  z.object({
    ts: z.number(),
    unit: z.string(),
    total: z.number(),
    offline: z.number(),
    error: z.number(),
    sleep: z.number(),
  }),
);
const meterRowsSchema = z.array(z.object({ meter: z.string(), power_w_s: z.number() }));
const payoutRowsSchema = z.array(
  z.object({ ts: z.number(), amount_btc: z.number(), pool_fee_btc: z.number().nullable() }),
);
const costRowsSchema = z.array(
  z.object({
    year: z.number(),
    month: z.number(),
    energy_usd: z.number().nullable(),
    operations_usd: z.number().nullable(),
  }),
);

const dirs: string[] = [];
const stores: unknown[] = [];

/** A store in a fresh tmpdir, closed and removed after the tests. */
function newStore(timezone: string) {
  const dir = mkdtempSync(join(tmpdir(), "reporting-edge-"));
  dirs.push(dir);
  const store = openStore(dir, { timezone });
  stores.push(store);
  return store;
}

/** A stack's app config, its paths resolved from its dir as `mdk run` does. */
const configFor = (stackDir: string, siteConfig: string) =>
  loadConfig(
    {
      siteConfig: join("..", stackDir === "." ? "dev" : "", "config", siteConfig),
      catalogue: join("..", stackDir === "." ? "dev" : "", "config", "hardware-catalogue.json"),
      historyDays: HISTORY_DAYS,
    },
    join(repoRoot, "dev", stackDir),
  );

let store: unknown;
let edges: z.infer<typeof edgesSchema>;

beforeAll(async () => {
  store = newStore("America/New_York");
  await seedEdgeCases({ store, config: configFor("edge", "site.edge.json") });
  edges = edgesSchema.parse(
    presetEdges("edge-cases", Number(callOn(store, "getMeta", "seed.anchor"))),
  );
}, 120_000);

afterAll(() => {
  for (const s of stores) callOn(s, "close");
  for (const d of dirs) rmSync(d, { recursive: true, force: true });
});

/** The hourly miner rows of `unit` read wholly inside [start, end). */
const rowsWithin = (w: { start: number; end: number }, unit?: string) =>
  minerRowsSchema
    .parse(callOn(store, "minerSamples", w.start, w.end - 1))
    .filter((r) => r.ts + HOUR <= w.end && (unit === undefined || r.unit === unit));

describe("the edge-case preset's miners", () => {
  it("takes a whole mining unit offline", () => {
    const rows = rowsWithin(edges.unitDark, edges.unitDark.unit);
    expect(rows.length).toBe((edges.unitDark.end - edges.unitDark.start) / HOUR);
    for (const r of rows) expect(r.offline).toBe(r.total);
  });

  it("faults a share of a unit's miners at once", () => {
    const rows = rowsWithin(edges.massError, edges.massError.unit);
    expect(rows.length).toBeGreaterThan(0);
    for (const r of rows) expect(r.error / r.total).toBeGreaterThan(0.2);
  });

  it("curtails the whole site", () => {
    const rows = rowsWithin(edges.curtailment);
    expect(rows.length).toBeGreaterThan(0);
    for (const r of rows) expect(r.sleep).toBe(r.total);
  });

  it("has no rows for a unit before it was commissioned, and rows after", () => {
    const { unit, at } = edges.commissioned;
    const before = minerRowsSchema
      .parse(callOn(store, "minerSamples", edges.anchor - HISTORY_DAYS * DAY, at - 1))
      .filter((r) => r.unit === unit);
    const after = rowsWithin({ start: at, end: edges.anchor }, unit);
    expect(before).toEqual([]);
    expect(after.length).toBe(3 * 24);
  });
});

describe("the edge-case preset's collection", () => {
  it("stores no sample inside a gap", () => {
    for (const gap of edges.sampleGaps)
      expect(callOn(store, "minerSamples", gap.start, gap.end - 1)).toEqual([]);
  });

  it("drops one unit meter for a day, keeping the others", () => {
    const meters = meterRowsSchema
      .parse(
        callOn(store, "meterTotals", [{ start: edges.meterGap.start, end: edges.meterGap.end }]),
      )
      .filter((r) => r.power_w_s > 0)
      .map((r) => r.meter);
    expect(meters).not.toContain(edges.meterGap.meter);
    expect(meters).toContain("pm-site");
  });

  it("leaves days without a payout, pays nothing one day, and hides the pool fee for a week", () => {
    const payoutsOn = (day: number) =>
      payoutRowsSchema.parse(callOn(store, "payouts", day, day + DAY - 1));
    for (const day of edges.noPayoutDays) expect(payoutsOn(day)).toEqual([]);
    for (const day of edges.zeroPayoutDays)
      expect(payoutsOn(day).map((p) => p.amount_btc)).toEqual([0]);
    const week = payoutRowsSchema.parse(
      callOn(store, "payouts", edges.noPoolFee.start, edges.noPoolFee.end - 1),
    );
    expect(week.length).toBe(7);
    for (const p of week) expect(p.pool_fee_btc).toBeNull();
    const dayBefore = payoutsOn(edges.noPoolFee.start - DAY);
    expect(dayBefore[0]?.pool_fee_btc).not.toBeNull();
  });

  it("leaves Cost Input months empty and one with energy only", () => {
    const anchor = new Date(edges.anchor);
    const anchorMonth = anchor.getUTCFullYear() * 12 + anchor.getUTCMonth() + 1;
    const byMonthsBefore = new Map(
      costRowsSchema
        .parse(callOn(store, "costs"))
        .map((c) => [anchorMonth - (c.year * 12 + c.month), c]),
    );
    for (const before of edges.costs.emptyMonthsBefore)
      expect(byMonthsBefore.has(before)).toBe(false);
    for (const before of edges.costs.energyOnlyMonthsBefore) {
      expect(byMonthsBefore.get(before)?.energy_usd).toBeGreaterThan(0);
      expect(byMonthsBefore.get(before)?.operations_usd).toBeNull();
    }
    expect(byMonthsBefore.get(1)?.operations_usd).toBeGreaterThan(0);
  });
});

describe("seeding stores", () => {
  it("refuses to reseed a store with another preset's history", async () => {
    await expect(seed({ store, config: configFor("edge", "site.edge.json") })).rejects.toThrow(
      "ERR_SEED_PRESET_MISMATCH",
    );
  });

  it("seeds the mock site without the edges after an edge-case seed", async () => {
    const plain = newStore("UTC");
    await seed({ store: plain, config: configFor(".", "site.json") });
    const rows = minerRowsSchema
      .parse(callOn(plain, "minerSamples", edges.unitDark.start, edges.unitDark.end - 1))
      .filter((r) => r.unit === edges.unitDark.unit);
    expect(rows.length).toBeGreaterThan(0);
    for (const r of rows) expect(r.offline).toBeLessThan(r.total);
  }, 120_000);
});
