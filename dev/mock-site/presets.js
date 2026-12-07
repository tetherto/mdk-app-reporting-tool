"use strict";

// The edge-case preset: what the dev/edge stack's history holds besides the
// mock site's ordinary days. Every edge sits at a fixed offset before the
// anchor, the UTC midnight of that stack's first seed, so all of them are in
// the past and fall on the same days relative to it whatever day QA starts.
// Live telemetry after the anchor is the mock site's as usual.
//
// sim.js applies the miners' edges (withPreset), seed.js the collection's: the
// gaps, the missing meter, the pool's payouts and the costs. docs/qa-guide.md
// lists them as a calendar. Windows are [start, end).

const HOUR = 60 * 60 * 1000;
const DAY = 24 * HOUR;

/** The anchor for a first seed at `now`: that UTC day's midnight. */
const anchorFor = (now) => Math.floor(now / DAY) * DAY;

function edgeCases(anchor) {
  const at = (daysBefore, hour = 0) => anchor - daysBefore * DAY + hour * HOUR;
  return {
    anchor,
    // Miners: a whole unit offline, a mass fault, the site curtailed, a unit
    // that only joined three days ago.
    unitDark: { unit: "mu-3", start: at(20), end: at(18) },
    massError: { unit: "mu-2", share: 0.3, start: at(15, 8), end: at(15, 14) },
    curtailment: { start: at(12, 14), end: at(12, 18) },
    commissioned: { unit: "mu-4", at: at(3) },
    // Collection: a unit meter missing for a day, and no samples at all.
    meterGap: { meter: "pm-02", start: at(10), end: at(9) },
    sampleGaps: [
      { start: at(25, 6), end: at(25, 12) },
      { start: at(45), end: at(43) },
    ],
    // Pool, by UTC day: no payout, a payout of nothing, and payouts without
    // the pool's fee (gross unknown).
    noPayoutDays: [at(32), at(31), at(30)],
    zeroPayoutDays: [at(33)],
    noPoolFee: { start: at(60), end: at(53) },
    // Cost Input, in months before the anchor's: none entered, energy only.
    costs: { emptyMonthsBefore: [3, 5], energyOnlyMonthsBefore: [4] },
  };
}

const PRESETS = { "edge-cases": edgeCases };

/** The named preset's edges for `anchor`. */
function presetEdges(name, anchor) {
  const make = PRESETS[name];
  if (!make) throw new Error(`ERR_MOCK_UNKNOWN_PRESET: ${name}`);
  return make(anchor);
}

const within = (w, ts) => ts >= w.start && ts < w.end;
const unitOf = (deviceId) => deviceId.slice(0, deviceId.lastIndexOf("-"));

/** No sample is stored at `ts`. */
const inSampleGap = (edges, ts) => edges.sampleGaps.some((w) => within(w, ts));

/** The meter has no reading at `ts`. */
const meterMissing = (edges, meterId, ts) =>
  edges.meterGap.meter === meterId && within(edges.meterGap, ts);

/**
 * A payout as the pool reports it under the edges: null when the pool paid
 * nothing that day, an amount of 0, or no pool fee.
 */
function edgePayout(edges, payout) {
  const day = Math.floor(payout.ts / DAY) * DAY;
  if (edges.noPayoutDays.includes(day)) return null;
  if (edges.zeroPayoutDays.includes(day)) return { ...payout, amountBtc: 0, poolFeeBtc: 0 };
  if (within(edges.noPoolFee, day)) return { ...payout, poolFeeBtc: null };
  return payout;
}

/** A Cost Input month under the edges: null when none was entered. */
function edgeCost(edges, row) {
  const anchor = new Date(edges.anchor);
  const before =
    anchor.getUTCFullYear() * 12 + anchor.getUTCMonth() + 1 - (row.year * 12 + row.month);
  if (edges.costs.emptyMonthsBefore.includes(before)) return null;
  if (edges.costs.energyOnlyMonthsBefore.includes(before)) return { ...row, operationsUsd: null };
  return row;
}

module.exports = {
  anchorFor,
  presetEdges,
  within,
  unitOf,
  inSampleGap,
  meterMissing,
  edgePayout,
  edgeCost,
};
