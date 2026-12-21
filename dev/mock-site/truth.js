"use strict";

// What the reports should say about the mock site, from the simulation: the
// expected rows for the sample times a store holds, and the figures a report
// makes of rows. scripts/check.mjs (`npm run dev:check`) sets the simulation's
// figures beside the same figures over the store's raw rows and the API's
// answer; the golden tests set them beside the reports.
//
// Nothing here reads the reports or the store's totals. The definitions are
// the reports' own (README, "Metric definitions"):
//   - A sample covers [ts, ts + interval) and counts in the bucket holding ts.
//   - A bucket's figure is each sample's figure times the seconds it covers,
//     over the seconds its samples cover (coveredSec). Energy is power over
//     that time; efficiency is the mining miners' power over the hashrate.
//   - A payout counts in the bucket holding its time, valued at the mean of
//     its UTC day's prices, else the last day's before it.

const sim = require("./sim");
const presets = require("./presets");
const { sampleAt, seededPayouts } = require("./seed");

const DAY = sim.DAY;
const STATUSES = ["online", "error", "offline", "sleep", "maintenance"];

/** A store's preset edges from its seed meta (`meta(key)`), or null for the mock site. */
function edgesOf(meta) {
  const preset = meta("seed.preset");
  if (!preset || preset === "default") return null;
  return presets.presetEdges(preset, Number(meta("seed.anchor")));
}

/**
 * The miner and meter rows the simulation gives at each sample time
 * ([{ ts, intervalS }]), in the store's row shape.
 */
function expectedSamples(times, edges) {
  const minerRows = [];
  const meterRows = [];
  for (const t of times) {
    const sample = sampleAt(t.ts, t.intervalS * 1000, edges);
    minerRows.push(...sample.minerRows);
    meterRows.push(...sample.meterRows);
  }
  return { minerRows, meterRows };
}

/** The payouts the pool reports in [start, end), as the store keeps them. */
function expectedPayouts(start, end, edges) {
  return seededPayouts(start, end, edges).filter((p) => p.ts < end);
}

/** The bucket start holding `ts` among a range's spans (sorted), or null outside them. */
function bucketFinder(spans) {
  return (ts) => {
    let lo = 0;
    let hi = spans.length - 1;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      if (ts < spans[mid].start) hi = mid - 1;
      else if (ts >= spans[mid].end) lo = mid + 1;
      else return spans[mid].bucket;
    }
    return null;
  };
}

/** Rows grouped by bucket, plus the whole range under "summary". */
function byBucket(rows, spans) {
  const find = bucketFinder(spans);
  const out = new Map([["summary", []]]);
  for (const r of rows) {
    const b = find(r.ts);
    if (b === null) continue;
    if (!out.has(b)) out.set(b, []);
    out.get(b).push(r);
    out.get("summary").push(r);
  }
  return out;
}

/**
 * Operations figures per bucket from miner rows and the sample times that
 * cover them: Map(bucket | "summary" → figures).
 */
function operationsFigures(minerRows, times, spans) {
  const seconds = new Map();
  for (const [b, ts] of byBucket(times, spans))
    seconds.set(
      b,
      ts.reduce((n, t) => n + t.intervalS, 0),
    );
  const out = new Map();
  for (const [b, rows] of byBucket(minerRows, spans)) {
    const t = seconds.get(b) ?? 0;
    if (t === 0) continue;
    const sum = (read) => rows.reduce((n, r) => n + read(r) * r.intervalS, 0);
    const h = sum((r) => r.hashrateThs);
    const byUnit = {};
    for (const r of rows)
      byUnit[r.unit] = (byUnit[r.unit] ?? 0) + (r.hashrateThs * r.intervalS) / t;
    const status = {
      online: sum((r) => r.low + r.normal + r.high) / t,
      error: sum((r) => r.error) / t,
      offline: sum((r) => r.offline) / t,
      sleep: sum((r) => r.sleep) / t,
      maintenance: sum((r) => r.maintenance) / t,
    };
    out.set(b, {
      coveredSec: t,
      hashrateThs: h / t,
      hashrateThsByUnit: byUnit,
      powerW: sum((r) => r.powerW) / t,
      efficiencyWThs: h > 0 ? sum((r) => r.miningPowerW) / h : null,
      energyMWh: sum((r) => r.powerW) / 3.6e9,
      miners: sum((r) => r.total) / t,
      status,
    });
  }
  return out;
}

/** Energy per meter per bucket, in MWh: Map(bucket | "summary" → { meter: MWh }). */
function consumptionFigures(meterRows, spans) {
  const out = new Map();
  for (const [b, rows] of byBucket(meterRows, spans)) {
    const mwh = {};
    for (const r of rows) mwh[r.meter] = (mwh[r.meter] ?? 0) + (r.powerW * r.intervalS) / 3.6e9;
    out.set(b, mwh);
  }
  return out;
}

/** Each UTC day's mean price, and the last day's at or before a time. */
function priceOn(prices) {
  const sums = new Map();
  for (const p of prices) {
    const day = Math.floor(p.ts / DAY) * DAY;
    const s = sums.get(day) ?? { sum: 0, n: 0 };
    sums.set(day, { sum: s.sum + p.usd, n: s.n + 1 });
  }
  const days = [...sums.keys()].sort((a, b) => a - b);
  return (ts) => {
    const day = days.findLast((d) => d <= ts);
    return day === undefined ? null : sums.get(day).sum / sums.get(day).n;
  };
}

/**
 * Payout figures per bucket: Map(bucket | "summary" → { payouts, btc,
 * poolFeeBtc, revenueUsd }), a figure null when a payout lacks what it needs.
 */
function payoutFigures(payouts, prices, spans) {
  const price = priceOn(prices);
  const out = new Map();
  for (const [b, rows] of byBucket(payouts, spans)) {
    if (rows.length === 0) continue;
    const fees = rows.map((p) => p.poolFeeBtc);
    const valued = rows.map((p) => [p.amountBtc, price(p.ts)]);
    out.set(b, {
      payouts: rows.length,
      btc: rows.reduce((n, p) => n + p.amountBtc, 0),
      poolFeeBtc: fees.includes(null) ? null : fees.reduce((n, f) => n + f, 0),
      revenueUsd: valued.some(([, usd]) => usd === null)
        ? null
        : valued.reduce((n, [btc, usd]) => n + btc * usd, 0),
    });
  }
  return out;
}

/** Status counts of a snapshot's rows (see STATUSES). */
function snapshotCounts(minerRows) {
  const sum = (read) => minerRows.reduce((n, r) => n + read(r), 0);
  return {
    total: sum((r) => r.total),
    online: sum((r) => r.low + r.normal + r.high),
    error: sum((r) => r.error),
    sleep: sum((r) => r.sleep),
    offline: sum((r) => r.offline),
    // Live, the collector reads it from the Kernel's device metadata (container: maintenance).
    maintenance: sum((r) => r.maintenance),
  };
}

module.exports = {
  STATUSES,
  edgesOf,
  expectedSamples,
  expectedPayouts,
  operationsFigures,
  consumptionFigures,
  payoutFigures,
  snapshotCounts,
};
