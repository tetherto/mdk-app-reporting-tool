#!/usr/bin/env node
// dev:check: what a report says against what it should say, on the mock site.
// For each figure of a route over a range it sets three values side by side:
//   sim    the simulation's, at the sample times the store holds (dev/mock-site/truth.js)
//   store  the same figure over the store's raw rows, read with SQL
//   api    the route's answer
// and names the first layer that disagrees: "data" when the store isn't what
// the simulation says (the seed, a mock or the collector), "report" when the
// API isn't what the store holds (the totals or a report). When all three
// agree and the page shows something else, the bug is in the UI.
//
//   MDK_USER=<name> MDK_PASSWORD=<password> npm run dev:check -- \
//     [--route operations|consumption|financials|miners] [--granularity hour|day|week|month] \
//     [--start <date or ms>] [--end <date or ms>] [--edge-cases | --short-history] [--all]
//
// Without --route it checks every route; the range defaults to the last 30
// days, up to the last stored sample (so the collector writing meanwhile moves
// nothing). Dates without a time are UTC midnights. --all lists every bucket,
// not only those that disagree. Exits 1 when a figure disagrees.
//
// Seeded samples (an hour or three long) must match the simulation exactly.
// Live ones went through the real workers and mocks, so they match within a
// tolerance that grows with a bucket's live share: meters move in steps of
// about 21.7 kW, a mock is set once a minute, and a miner in maintenance
// doesn't answer, so it reads as offline. USD figures use the store's prices,
// which are checked against the simulation's on their own line.
import { existsSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { DEV, selectedStack } from "./lib.mjs";

const require = createRequire(import.meta.url);
const truth = require("../dev/mock-site/truth.js");
const sim = require("../dev/mock-site/sim.js");
const { bucketSpans } = require("../plugin/lib/time.js");

const GATEWAY = process.env.MDK_GATEWAY ?? "http://localhost:3847";
const APP = "reporting";
const ROUTES = ["operations", "consumption", "financials", "miners"];
const DAY = sim.DAY;
// A sample this long or longer was seeded; shorter ones were collected live.
const SEEDED_S = 3600;
const FLEET = sim.fleet.units.reduce((n, u) => n + u.miners, 0);
// How far a live sample may drift from the simulation (see the header), as a
// share of a figure: a mock set once a minute moves miner figures a little,
// and a unit meter's 21.7 kW steps a little more.
const LIVE_REL_TOL = 0.05;
const LIVE_METER_REL_TOL = 0.06;
// The share of the fleet in maintenance (unanswering, so offline) or between
// states when a live sample is read: how far a live status count may drift.
const LIVE_COUNT_TOL = 0.02 * FLEET;

const fail = (message) => {
  console.error(message);
  process.exit(2);
};

// --- arguments ---------------------------------------------------------------

const stack = selectedStack();
const opts = { route: null, start: null, end: null, granularity: "day", all: false };
for (let i = 0; i < stack.rest.length; i++) {
  const arg = stack.rest[i];
  if (arg === "--all") opts.all = true;
  else if (["--route", "--start", "--end", "--granularity"].includes(arg)) {
    const value = stack.rest[++i];
    if (value === undefined) fail(`ERR_CHECK_ARG: ${arg} needs a value`);
    opts[arg.slice(2)] = value;
  } else fail(`ERR_CHECK_ARG: unknown argument ${arg}`);
}
if (opts.route !== null && !ROUTES.includes(opts.route))
  fail(`ERR_CHECK_ARG: --route is one of ${ROUTES.join(", ")}`);
const toMs = (v) => (/^\d+$/.test(v) ? Number(v) : Date.parse(v));

// --- the store, read-only ----------------------------------------------------

const dbPath = join(DEV, stack.dir, ".mdk", "apps", APP, "store", "data", "reporting.db");
if (!existsSync(dbPath))
  fail(`ERR_CHECK_STORE: no store at ${dbPath}: start the stack (npm run dev:stack) first`);
const db = new DatabaseSync(dbPath, { readOnly: true });
const meta = (key) => db.prepare("SELECT value FROM meta WHERE key = ?").get(key)?.value ?? null;
const edges = truth.edgesOf(meta);
const timezone = meta("totalsTimezone") ?? "UTC";

const { lo, hi } = db.prepare("SELECT MIN(ts) AS lo, MAX(ts) AS hi FROM miner_sample_times").get();
if (hi === null) fail("ERR_CHECK_STORE: the store has no samples yet; wait for the seed");
const end = Math.min(opts.end === null ? hi : toMs(opts.end), hi);
const start = opts.start === null ? end - 30 * DAY : toMs(opts.start);
if (!Number.isFinite(start) || !Number.isFinite(end) || start >= end)
  fail("ERR_CHECK_ARG: --start and --end must be dates or ms, start before end");

// --- the API -----------------------------------------------------------------

async function signIn() {
  const username = process.env.MDK_USER;
  const password = process.env.MDK_PASSWORD;
  if (!username || !password)
    fail(
      "ERR_CHECK_AUTH: set MDK_USER and MDK_PASSWORD to a dashboard user of this stack (npm run dev:user -- <name>)",
    );
  const res = await fetch(`${GATEWAY}/auth/login`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ username, password }),
  }).catch((err) =>
    fail(
      `ERR_CHECK_API: no Gateway at ${GATEWAY} (${err.cause?.code ?? err.message}): is the stack running?`,
    ),
  );
  if (!res.ok) fail(`ERR_CHECK_AUTH: sign-in answered ${res.status}`);
  return (await res.json()).accessToken;
}

const token = await signIn();
async function route(path, query = {}) {
  const url = new URL(`${GATEWAY}/apps/${APP}/api/reporting/${path}`);
  for (const [k, v] of Object.entries(query)) url.searchParams.set(k, String(v));
  const res = await fetch(url, { headers: { authorization: `Bearer ${token}` } });
  if (!res.ok) fail(`ERR_CHECK_API: ${path} answered ${res.status}: ${await res.text()}`);
  return res.json();
}

// --- comparing ---------------------------------------------------------------

/** Equal once rounded as the API rounds (`dp`), or within `rel` of each other, or `abs`. */
function close(a, b, dp, rel = 0, abs = 0) {
  if (a === null || a === undefined || b === null || b === undefined)
    return (a ?? null) === (b ?? null);
  const diff = Math.abs(a - b);
  return (
    diff <= 0.5 * 10 ** -dp + 1e-9 ||
    diff <= abs ||
    diff <= rel * Math.max(Math.abs(a), Math.abs(b))
  );
}

const fmt = (v, dp) => (v === null || v === undefined ? "—" : Number(v).toFixed(dp));
const dateOf = new Intl.DateTimeFormat("en-CA", {
  timeZone: timezone,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});
const label = (b) => (b === "summary" ? "period" : dateOf.format(b).replace(",", ""));

let mismatches = 0;

/**
 * Prints one route's figures: the period always, buckets that disagree (all
 * of them with --all). `figures` are { name, dp, sim, store, api, tol, apiTol? }
 * with each value read from a bucket key; tol(bucket) → { rel, abs } bounds sim
 * vs store, apiTol(bucket) → abs bounds store vs api beyond the API's rounding.
 */
function report(title, buckets, figures, note) {
  console.log(`\n${title}${note ? `  (${note})` : ""}`);
  const rows = [];
  let bad = 0;
  for (const b of buckets) {
    for (const f of figures) {
      const [s, st, a] = [f.sim(b), f.store(b), f.api(b)];
      const tol = f.tol(b);
      const verdict = !close(s, st, f.dp, tol.rel, tol.abs)
        ? "data: store ≠ sim"
        : !close(st, a, f.dp, 0, f.apiTol?.(b) ?? 0)
          ? "report: api ≠ store"
          : "ok";
      if (verdict !== "ok") bad += 1;
      if (b === "summary" || opts.all || verdict !== "ok")
        rows.push([label(b), f.name, fmt(s, f.dp), fmt(st, f.dp), fmt(a, f.dp), verdict]);
    }
  }
  const widths = [16, 26, 16, 16, 16].map((w, i) =>
    Math.max(w, ...rows.map((r) => r[i].length + 1)),
  );
  console.log(
    ["bucket", "figure", "sim", "store", "api", ""]
      .map((h, i) => h.padEnd(widths[i] ?? 0))
      .join(""),
  );
  for (const r of rows)
    console.log(
      r
        .map((c, i) =>
          i < 2 || i === 5 ? c.padEnd(widths[i] ?? 0) : c.padStart(widths[i] - 1) + " ",
        )
        .join(""),
    );
  const agree = buckets.length > 1 ? `all ${buckets.length - 1} buckets agree` : "agrees";
  console.log(bad === 0 ? `  ${agree}` : `  ${bad} figure(s) disagree`);
  mismatches += bad;
}

// --- reading ------------------------------------------------------------------

const spans = bucketSpans(start, end, opts.granularity, timezone);
const times = db
  .prepare("SELECT ts, interval_s FROM miner_sample_times WHERE ts >= ? AND ts < ? ORDER BY ts")
  .all(start, end)
  .map((r) => ({ ts: r.ts, intervalS: r.interval_s }));
const liveShare = new Map();
{
  const find = (ts) => spans.find((s) => ts >= s.start && ts < s.end)?.bucket;
  const acc = new Map([["summary", [0, 0]]]);
  for (const t of times) {
    for (const b of [find(t.ts), "summary"]) {
      const [live, all] = acc.get(b) ?? [0, 0];
      acc.set(b, [live + (t.intervalS < SEEDED_S ? t.intervalS : 0), all + t.intervalS]);
    }
  }
  for (const [b, [live, all]] of acc) liveShare.set(b, all > 0 ? live / all : 0);
}
const share = (b) => liveShare.get(b) ?? 0;
const expected = truth.expectedSamples(times, edges);
const bucketsOf = (apiBuckets) => ["summary", ...apiBuckets.map((x) => x.ts)];
const byTs = (apiBuckets) => new Map(apiBuckets.map((x) => [x.ts, x]));

console.log(
  `dev:check  ${stack.preset} stack  ${timezone}  ${opts.granularity} buckets  ${label(start)} → ${label(end)}` +
    `  (${Math.round(share("summary") * 100)}% of the sampled time collected live)`,
);

async function checkOperations() {
  const rows = db
    .prepare("SELECT * FROM miner_samples WHERE ts >= ? AND ts < ? ORDER BY ts")
    .all(start, end)
    .map((r) => ({
      ts: r.ts,
      unit: r.unit,
      intervalS: r.interval_s,
      total: r.total,
      low: r.low,
      normal: r.normal,
      high: r.high,
      sleep: r.sleep,
      error: r.error,
      offline: r.offline,
      maintenance: r.maintenance,
      hashrateThs: r.hashrate_ths,
      powerW: r.power_w,
      miningPowerW: r.mining_power_w,
    }));
  const s = truth.operationsFigures(expected.minerRows, times, spans);
  const st = truth.operationsFigures(rows, times, spans);
  const res = await route("operations", { start, end, granularity: opts.granularity });
  const api = byTs(res.buckets);
  const at = (b) => (b === "summary" ? res.summary : api.get(b));
  const units = sim.fleet.units.map((u) => u.worker);
  const fig = (name, dp, read, readApi, tol) => ({
    name,
    dp,
    sim: (b) => (s.has(b) ? read(s.get(b)) : null),
    store: (b) => (st.has(b) ? read(st.get(b)) : null),
    api: (b) => (at(b) ? readApi(at(b)) : null),
    tol,
  });
  const relTol = (b) => ({ rel: LIVE_REL_TOL * share(b), abs: 0 });
  const countTol = (b) => ({ rel: 0, abs: share(b) * LIVE_COUNT_TOL });
  report("operations", bucketsOf(res.buckets), [
    fig(
      "covered s",
      0,
      (f) => f.coveredSec,
      (a) => a.coveredSec,
      () => ({ rel: 0, abs: 0 }),
    ),
    fig(
      "hashrate TH/s",
      2,
      (f) => f.hashrateThs,
      (a) => a.hashrateThs.site,
      relTol,
    ),
    ...units.map((u) =>
      fig(
        `hashrate ${u} TH/s`,
        2,
        (f) => f.hashrateThsByUnit[u] ?? null,
        (a) => a.hashrateThs.byUnit[u] ?? null,
        relTol,
      ),
    ),
    fig(
      "power W",
      2,
      (f) => f.powerW,
      (a) => a.powerW.site,
      relTol,
    ),
    fig(
      "efficiency W/TH",
      3,
      (f) => f.efficiencyWThs,
      (a) => a.efficiencyWThs.site,
      relTol,
    ),
    fig(
      "energy MWh",
      4,
      (f) => f.energyMWh,
      (a) => a.energyMWh,
      relTol,
    ),
    fig(
      "miners",
      1,
      (f) => f.miners,
      (a) => a.miners,
      countTol,
    ),
    ...truth.STATUSES.map((st2) =>
      fig(
        `status ${st2}`,
        1,
        (f) => f.status[st2],
        (a) => a.status[st2],
        countTol,
      ),
    ),
  ]);
}

async function checkConsumption() {
  const rows = db
    .prepare(
      "SELECT ts, meter, interval_s, power_w FROM meter_samples WHERE ts >= ? AND ts < ? ORDER BY ts",
    )
    .all(start, end)
    .map((r) => ({ ts: r.ts, meter: r.meter, intervalS: r.interval_s, powerW: r.power_w }));
  const s = truth.consumptionFigures(expected.meterRows, spans);
  const st = truth.consumptionFigures(rows, spans);
  const res = await route("consumption", { start, end, granularity: opts.granularity });
  const api = byTs(res.buckets);
  // The route has no period total: sum its buckets.
  const apiMWh = (b, id) => {
    const read = (x) => (id === res.siteMeter?.id ? x.siteMeterMWh : x.byMeter[id]);
    if (b !== "summary") return api.has(b) ? read(api.get(b)) : null;
    const vals = res.buckets.map(read).filter((v) => v !== null && v !== undefined);
    return vals.length ? vals.reduce((n, v) => n + v, 0) : null;
  };
  const meters = [...res.meters.map((m) => m.id), ...(res.siteMeter ? [res.siteMeter.id] : [])];
  report(
    "consumption",
    bucketsOf(res.buckets),
    meters.map((id) => ({
      name: `${id} MWh`,
      dp: 4,
      sim: (b) => s.get(b)?.[id] ?? null,
      store: (b) => st.get(b)?.[id] ?? null,
      api: (b) => apiMWh(b, id),
      tol: (b) => ({ rel: LIVE_METER_REL_TOL * share(b), abs: 0 }),
      // The period is the sum of buckets the API rounded to 4 decimals.
      apiTol: (b) => (b === "summary" ? res.buckets.length * 0.5e-4 : 0),
    })),
  );
}

async function checkFinancials() {
  const historyStart = Math.max(start, lo);
  const stored = db
    .prepare(
      "SELECT ts, amount_btc, pool_fee_btc FROM payouts WHERE ts >= ? AND ts < ? ORDER BY ts",
    )
    .all(start, end)
    .map((r) => ({ ts: r.ts, amountBtc: r.amount_btc, poolFeeBtc: r.pool_fee_btc }));
  const prices = db
    .prepare("SELECT ts, usd FROM prices WHERE ts < ? ORDER BY ts")
    .all(end)
    .map((r) => ({ ts: r.ts, usd: r.usd }));
  const s = truth.payoutFigures(truth.expectedPayouts(historyStart, end, edges), prices, spans);
  const st = truth.payoutFigures(stored, prices, spans);
  const res = await route("financials", { start, end, granularity: opts.granularity });
  const api = byTs(res.buckets);
  const at = (b) => (b === "summary" ? res.summary : api.get(b));
  const fig = (name, dp, key) => ({
    name,
    dp,
    sim: (b) => s.get(b)?.[key] ?? (key === "payouts" ? 0 : null),
    store: (b) => st.get(b)?.[key] ?? (key === "payouts" ? 0 : null),
    // A bucket with samples but no payout answers 0 BTC and null figures.
    api: (b) => {
      const x = at(b);
      if (!x) return key === "payouts" ? 0 : null;
      return x.payouts === 0 && key !== "payouts" ? null : x[key];
    },
    tol: () => ({ rel: 0, abs: 0 }),
  });
  report("financials (payouts)", bucketsOf(res.buckets), [
    fig("payouts", 0, "payouts"),
    fig("BTC", 8, "btc"),
    fig("pool fee BTC", 8, "poolFeeBtc"),
    fig("revenue at receipt USD", 2, "revenueUsd"),
  ]);

  if (sim.fleet.marketLive) {
    console.log("market data: live (fleet.json marketLive), not checked against the simulation");
    return;
  }
  // Every stored market point against the mock market's source.
  const network = db
    .prepare(
      "SELECT ts, hashrate_hs, btc_per_phs_day, fee_share FROM network WHERE ts >= ? AND ts < ?",
    )
    .all(start, end);
  const allPrices = prices.filter((p) => p.ts >= start);
  const badPrices = allPrices.filter((p) => !close(p.usd, sim.btcPriceUsd(p.ts), 2));
  const reward = (day) => sim.SUBSIDY_BTC + sim.feePerBlockBtc(day);
  const badNetwork = network.filter(
    (n) =>
      (n.hashrate_hs !== null &&
        !close(n.hashrate_hs, sim.networkHashrateEhs(n.ts) * 1e18, 0, 1e-9)) ||
      (n.btc_per_phs_day !== null &&
        !close(
          n.btc_per_phs_day,
          (sim.BLOCKS_PER_DAY * reward(n.ts)) / (sim.networkHashrateEhs(n.ts) * 1000),
          10,
          1e-6,
        )) ||
      (n.fee_share !== null &&
        !close(n.fee_share, sim.feePerBlockBtc(n.ts) / reward(n.ts), 7, 1e-6)),
  );
  const ok = badPrices.length === 0 && badNetwork.length === 0;
  console.log(
    `market data: ${allPrices.length} prices, ${network.length} network days: ` +
      (ok
        ? "all match the simulation"
        : `data: ${badPrices.length} prices and ${badNetwork.length} network days differ from the simulation (first: ${label(
            (badPrices[0] ?? badNetwork[0]).ts,
          )})`),
  );
  if (!ok) mismatches += 1;
}

async function checkMiners() {
  const res = await route("miners");
  if (res.ts === null) {
    console.log("\nminers: no snapshot yet");
    return;
  }
  const rows = db.prepare("SELECT * FROM miner_samples WHERE ts = ?").all(res.ts);
  const snap = { ts: res.ts, intervalS: res.intervalS };
  const simRows = truth.expectedSamples([snap], edges).minerRows;
  const s = truth.snapshotCounts(simRows);
  const st = truth.snapshotCounts(rows);
  const a = truth.snapshotCounts([res.site]);
  const live = snap.intervalS < SEEDED_S;
  const counts = ["total", "online", "error", "sleep", "offline", "maintenance"];
  report(
    `miners (snapshot at ${label(res.ts)})`,
    ["summary"],
    counts.map((c) => ({
      name: c,
      dp: 0,
      sim: () => s[c],
      store: () => st[c],
      api: () => a[c],
      tol: () => ({ rel: 0, abs: live && c !== "total" ? LIVE_COUNT_TOL : 0 }),
    })),
  );
}

const checks = {
  operations: checkOperations,
  consumption: checkConsumption,
  financials: checkFinancials,
  miners: checkMiners,
};
for (const name of opts.route === null ? ROUTES : [opts.route])
  // oxlint-disable-next-line no-await-in-loop -- one route at a time, so their tables print in order
  await checks[name]();
console.log(mismatches === 0 ? "\n✔ every figure agrees" : `\n✖ ${mismatches} figure(s) disagree`);
process.exitCode = mismatches === 0 ? 0 : 1;
