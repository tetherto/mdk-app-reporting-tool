"use strict";

// The mock site's simulation. Every value is a pure function of (seed, device,
// time), so the mock workers serving live telemetry and the history seed that
// backfills the app's store agree on what the fleet did at any moment.
//
// Nothing here is MDK code or app code: it stands in for real hardware, a real
// pool and the market. The app never imports it, only the mocks and the seed do.

const fleet = require("./fleet.json");
const catalogue = require("../config/hardware-catalogue.json");
const { within, unitOf } = require("./presets");

const MINUTE = 60 * 1000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

const SUBSIDY_BTC = 3.125;
const BLOCKS_PER_DAY = 144;
const POOL_FEE = 0.02;

// Reference point for the mock network hashrate: 1,100 EH/s on 1 October 2026,
// growing about 2% a month. The mock market API serves it as the network's, so
// network hashprice and the pool's payouts come from the same figures.
const NETWORK_REF_TS = Date.UTC(2026, 9, 1);
const NETWORK_REF_EHS = 1100;
const NETWORK_DAILY_GROWTH = 0.00066;

const POWER_MODE = {
  low: { hashrate: 0.8, power: 0.78 },
  normal: { hashrate: 1, power: 1 },
  high: { hashrate: 1.1, power: 1.18 },
};

const modelsById = new Map(catalogue.models.map((m) => [m.id, m]));

// 32-bit string hash (FNV-1a), then a mixing step, mapped to [0, 1).
function rand(...parts) {
  let h = 0x811c9dc5 ^ fleet.seed;
  for (const part of parts) {
    const s = String(part);
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 0x01000193);
    }
    h ^= 0x2f;
    h = Math.imul(h, 0x01000193);
  }
  h ^= h >>> 16;
  h = Math.imul(h, 0x85ebca6b);
  h ^= h >>> 13;
  h = Math.imul(h, 0xc2b2ae35);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}

function minerIds(unit) {
  const ids = [];
  for (let i = 1; i <= unit.miners; i++) ids.push(`${unit.worker}-${String(i).padStart(3, "0")}`);
  return ids;
}

/**
 * The unit's miners in maintenance: `unit.maintenance` of them, picked by the
 * seed. MDK marks maintenance as device metadata (`container: maintenance`),
 * which a worker takes from mdk.yaml when it starts, so the set is fixed:
 * generate.mjs declares it there, and the seed and the live mocks both read it
 * from here.
 */
function maintenanceIds(unit) {
  return minerIds(unit)
    .map((id) => ({ id, r: rand(id, "maintenance") }))
    .sort((a, b) => a.r - b.r)
    .slice(0, unit.maintenance ?? 0)
    .map((m) => m.id);
}

const inMaintenance = new Set(fleet.units.flatMap(maintenanceIds));

// The active preset's edges (presets.js), or null: the mock site as it is.
// Only withPreset sets them, for one call; the live mocks never do.
let edges = null;

/** `fn()` under a preset's edges (null for none), then the edges it found. */
function withPreset(presetEdges, fn) {
  const before = edges;
  const use = (e) => {
    if (e !== edges) payoutCache.clear();
    edges = e;
  };
  use(presetEdges);
  try {
    return fn();
  } finally {
    use(before);
  }
}

const idle = (status, powerW) => ({ status, powerMode: null, hashrateThs: 0, powerW });
const faulted = (model) => idle("error", Math.round(model.nominalPowerW * 0.1));

/**
 * A miner's state under the preset's edges: null before its unit was
 * commissioned, the edge's state inside one, else undefined.
 */
function edgeState(deviceId, model, ts) {
  const unit = unitOf(deviceId);
  if (unit === edges.commissioned.unit && ts < edges.commissioned.at) return null;
  if (unit === edges.unitDark.unit && within(edges.unitDark, ts)) return idle("offline", 0);
  if (within(edges.curtailment, ts)) return idle("sleeping", 20);
  if (
    unit === edges.massError.unit &&
    within(edges.massError, ts) &&
    rand(deviceId, "edge-error") < edges.massError.share
  )
    return faulted(model);
  return undefined;
}

/**
 * What one miner is doing at `ts`; null when it isn't there yet (a preset's
 * unit commissioned later).
 * @returns {{ status: string, powerMode: string|null, hashrateThs: number, powerW: number }|null}
 */
function minerState(deviceId, modelId, ts) {
  const model = modelsById.get(modelId);
  if (!model) throw new Error(`ERR_MOCK_UNKNOWN_MODEL: ${modelId}`);

  if (edges !== null) {
    const edged = edgeState(deviceId, model, ts);
    if (edged !== undefined) return edged;
  }

  // The fleet's maintenance miners, declared in mdk.yaml (maintenanceIds).
  if (inMaintenance.has(deviceId)) return idle("maintenance", 0);

  const roll = rand(deviceId, "status", Math.floor(ts / HOUR));
  if (roll < 0.012) return idle("offline", 0);
  if (roll < 0.02) return faulted(model);
  if (roll < 0.032) return idle("sleeping", 20);

  const modeRoll = rand(deviceId, "mode", Math.floor(ts / DAY));
  const powerMode = modeRoll < 0.1 ? "low" : modeRoll < 0.85 ? "normal" : "high";
  const scale = POWER_MODE[powerMode];
  const slot = Math.floor(ts / (5 * MINUTE));
  const hashrateThs =
    model.nominalHashrateThs * scale.hashrate * (0.96 + 0.05 * rand(deviceId, "hr", slot));
  const powerW = model.nominalPowerW * scale.power * (0.99 + 0.02 * rand(deviceId, "pw", slot));
  return {
    status: "mining",
    powerMode,
    hashrateThs: Math.round(hashrateThs * 100) / 100,
    powerW: Math.round(powerW),
  };
}

function unitPowerW(unit, ts) {
  let sum = 0;
  for (const id of minerIds(unit)) sum += minerState(id, unit.model, ts)?.powerW ?? 0;
  return sum;
}

// A mining unit's meter reads its miners plus cooling and auxiliaries; the
// site meter reads every unit meter plus the site's own load.
const unitMeterW = (minersW) => Math.round(minersW * 1.035);
const siteMeterW = (unitMetersW) =>
  Math.round(unitMetersW.reduce((a, b) => a + b, 0) * 1.01 + 15000);

/** Power at a meter at `ts`. */
function meterPowerW(meterId, ts) {
  if (meterId === fleet.siteMeter)
    return siteMeterW(fleet.units.map((u) => unitMeterW(unitPowerW(u, ts))));
  const unit = fleet.units.find((u) => u.meter === meterId);
  if (!unit) throw new Error(`ERR_MOCK_UNKNOWN_METER: ${meterId}`);
  return unitMeterW(unitPowerW(unit, ts));
}

function networkHashrateEhs(ts) {
  const days = (ts - NETWORK_REF_TS) / DAY;
  const wobble = 1 + 0.04 * (rand("network", Math.floor(ts / DAY)) - 0.5);
  return NETWORK_REF_EHS * Math.exp(NETWORK_DAILY_GROWTH * days) * wobble;
}

/** Transaction fees per block on the UTC day starting at `dayStart`, in BTC. */
function feePerBlockBtc(dayStart) {
  return 0.015 + 0.035 * rand("fees", Math.floor(dayStart / DAY));
}

// The mock BTC price: around $100k with a yearly and a monthly swing and
// hourly noise. Served by the mock market API, so USD figures are as
// deterministic as the rest of the site.
const PRICE_REF_USD = 100000;

function btcPriceUsd(ts) {
  const days = (ts - NETWORK_REF_TS) / DAY;
  const swing =
    1 + 0.2 * Math.sin((2 * Math.PI * days) / 365) + 0.05 * Math.sin((2 * Math.PI * days) / 29);
  const noise = 1 + 0.01 * (rand("price", Math.floor(ts / HOUR)) - 0.5);
  return Math.round(PRICE_REF_USD * swing * noise * 100) / 100;
}

// Fleet hashrate over one UTC day, sampled every six hours.
function fleetDayHashrateThs(dayStart) {
  let sum = 0;
  for (let k = 0; k < 4; k++) {
    const ts = dayStart + k * 6 * HOUR + 3 * HOUR;
    for (const unit of fleet.units) {
      for (const id of minerIds(unit)) sum += minerState(id, unit.model, ts)?.hashrateThs ?? 0;
    }
  }
  return sum / 4;
}

const payoutCache = new Map();

/**
 * The pool's payout for one UTC day of mining, paid at the end of that day:
 * the fleet's share of the network times the day's block rewards, less the
 * pool fee, split into block subsidy and transaction fees.
 */
function dailyPayout(dayStart) {
  if (payoutCache.has(dayStart)) return payoutCache.get(dayStart);
  const share = fleetDayHashrateThs(dayStart) / (networkHashrateEhs(dayStart) * 1e6);
  const subsidyBtc = share * BLOCKS_PER_DAY * SUBSIDY_BTC * (1 - POOL_FEE);
  const feeBtc = share * BLOCKS_PER_DAY * feePerBlockBtc(dayStart) * (1 - POOL_FEE);
  const date = new Date(dayStart).toISOString().slice(0, 10);
  const payout = {
    id: `ocean-mock-${date}`,
    ts: dayStart + DAY - 1000,
    amountBtc: round8(subsidyBtc + feeBtc),
    subsidyBtc: round8(subsidyBtc),
    feeBtc: round8(feeBtc),
  };
  payoutCache.set(dayStart, payout);
  return payout;
}

/** Payouts whose time falls in [start, end]; only complete days are paid. */
function payouts(start, end) {
  const out = [];
  const now = Date.now();
  for (let day = Math.floor(start / DAY) * DAY; day <= end; day += DAY) {
    const p = dailyPayout(day);
    if (p.ts >= start && p.ts <= end && p.ts <= now) out.push(p);
  }
  return out;
}

function round8(n) {
  return Math.round(n * 1e8) / 1e8;
}

module.exports = {
  fleet,
  catalogue,
  HOUR,
  DAY,
  minerIds,
  maintenanceIds,
  minerState,
  withPreset,
  meterPowerW,
  unitMeterW,
  siteMeterW,
  networkHashrateEhs,
  feePerBlockBtc,
  btcPriceUsd,
  payouts,
  POOL_FEE,
  SUBSIDY_BTC,
  BLOCKS_PER_DAY,
};
