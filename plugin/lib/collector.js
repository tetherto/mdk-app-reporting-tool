"use strict";

// Samples the site through the Kernel and writes the history the reports read:
//   - miners: every sampleIntervalSec, rolled up per mining unit and model
//   - meters: on the same tick, one power reading per meter
//   Both come from each worker's cache: one `list` request (with `status`)
//   per worker, answered from the snaps the worker collects on its own timer,
//   so a sample never reaches a device. A device its worker's list leaves out
//   reads offline, and the sample is degraded: logged, and counted on /site.
//   A worker without that cache leaves its devices offline, unless
//   `liveFallback` is set: then they are pulled one by one (`metrics`), as a
//   stack of plain contract workers needs.
//   A miner the operator has put in maintenance (MDK's device metadata
//   `container: maintenance`, which the Kernel keeps) counts as maintenance,
//   whatever its worker reads: its worker stops polling it, so it reads offline.
//   - pool payouts and market data: every SYNC_INTERVAL_MS, backfilled as far
//     back as the worker answers (historyDays at most)
// Read-only against MDK: it only pulls telemetry, never sends a command.

const { minerReader, meterReader, minerFromSnap, meterFromSnap } = require("./telemetry");
const { DAY } = require("./time");

const SYNC_INTERVAL_MS = 10 * 60 * 1000;
// After a failed sync (say a worker the Kernel has listed but not connected to
// yet), try again this soon instead of a full interval later.
const SYNC_RETRY_MS = 60 * 1000;
const PULL_CONCURRENCY = 64;
// An on-demand refresh within this long of the last sample answers that sample:
// any viewer can ask for one, and each pulls the whole fleet.
const REFRESH_MIN_AGE_MS = 15 * 1000;
const BACKFILL_CHUNK_MS = 90 * DAY;
// MDK's device metadata marks a miner in maintenance with this container.
const MAINTENANCE_CONTAINER = "maintenance";

async function mapLimit(items, limit, fn) {
  const out = Array.from({ length: items.length });
  let next = 0;
  const worker = async () => {
    while (next < items.length) {
      const i = next++;
      // oxlint-disable-next-line no-await-in-loop -- each lane takes the next item when its last one settles
      out[i] = await fn(items[i], i);
    }
  };
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return out;
}

const emptyRollup = (unit, model) => ({
  unit,
  model,
  total: 0,
  low: 0,
  normal: 0,
  high: 0,
  sleep: 0,
  error: 0,
  offline: 0,
  maintenance: 0,
  hashrateThs: 0,
  powerW: 0,
  miningPowerW: 0,
});

function createCollector({ client, store, config, logger }) {
  const state = {
    kernelConnected: false,
    lastSampleAt: null,
    lastError: null,
    // Devices the last sample read offline because their worker's cached list
    // left them out, and a line saying which workers: the sample is degraded.
    missingDevices: 0,
    warning: null,
    // deviceId -> workerId, and workerId -> deviceIds, from the last discovery
    devices: new Map(),
    workers: new Map(),
    lastSyncAt: 0,
    sources: { pool: false, market: false },
    // The last sync's error for a source whose device is discovered, else null:
    // wired but failing, as opposed to not wired.
    sourceErrors: { pool: null, market: null },
  };
  const readers = new Map();
  // Devices two mining units both claim, warned about once.
  const warnedTwice = new Set();
  // Workers already reported as serving no cache, so the warning is logged once.
  const uncached = new Set();
  // The device metadata query failing is logged once, until it answers again.
  let warnedMaintenance = false;
  // workerId -> the ids its list left out in the last sample, so a change is logged once.
  const omitted = new Map();
  let timer = null;
  let syncing = null;
  let sampling = null;

  async function reader(kind, deviceId) {
    const workerId = state.devices.get(deviceId);
    const key = `${kind}:${workerId}`;
    if (readers.has(key)) return readers.get(key);
    let capabilities = null;
    let answered = false;
    try {
      const res = await client.getCapabilities(deviceId);
      capabilities =
        (res && (res.capabilities || (res.contract && res.contract.capabilities))) || null;
      answered = true;
    } catch (err) {
      logger.warn("capabilities of %s unavailable: %s", deviceId, err.message);
    }
    const read = kind === "miner" ? minerReader(capabilities) : meterReader(capabilities);
    // A worker that answers is read the same way from then on, with the default
    // channels and units when it declares none. One whose lookup failed is read
    // with the defaults for this sample only: the next one asks again.
    if (answered) readers.set(key, read);
    return read;
  }

  async function discover() {
    // getStatus retries the first request; a stopped or dead worker's devices
    // are not wired (MDK's mvp-site skips them the same way).
    const { workers } = await client.getStatus();
    state.devices = new Map();
    state.workers = new Map();
    for (const w of workers) {
      if (w.state === "TERMINATED" || w.healthState === "DEAD") continue;
      const deviceIds = Array.isArray(w.deviceIds) ? w.deviceIds : [];
      state.workers.set(w.workerId, deviceIds);
      for (const id of deviceIds) state.devices.set(id, w.workerId);
    }
    state.kernelConnected = true;
  }

  /**
   * Device ids of each mining unit, from the site config and what the Kernel
   * lists. A device two units claim (by id in one, by worker in another) counts
   * in the first one only.
   */
  function unitDevices() {
    const claimed = new Map();
    return config.miningUnits.map((unit) => {
      const ids = new Set(unit.devices.filter((id) => state.devices.has(id)));
      for (const [id, workerId] of state.devices) if (unit.workers.includes(workerId)) ids.add(id);
      for (const id of ids) {
        const owner = claimed.get(id);
        if (owner === undefined) {
          claimed.set(id, unit.id);
          continue;
        }
        ids.delete(id);
        if (!warnedTwice.has(id)) {
          warnedTwice.add(id);
          logger.warn(
            "device %s is in mining units %s and %s: counted in %s",
            id,
            owner,
            unit.id,
            owner,
          );
        }
      }
      return { unit, ids: [...ids] };
    });
  }

  async function pullMetrics(deviceId) {
    try {
      const tel = await client.pullTelemetry(deviceId, "metrics", { timeout: 10000 });
      return tel && tel.metrics && !tel.error ? tel.metrics : null;
    } catch {
      return null;
    }
  }

  /**
   * One worker's cached things by device id, or null when it does not serve
   * the worker-infra `list` built-in (a plain contract worker) or the
   * request fails. Asked of the worker, with no device addressed: a list
   * addressed to one of its devices answers that device only.
   */
  async function readCache(workerId) {
    const deviceIds = state.workers.get(workerId) || [];
    let reply;
    try {
      const res = await client.pullWorkerQuery(
        { workers: [workerId], type: "list", limit: Math.max(deviceIds.length, 1), status: true },
        { timeout: 30000 },
      );
      reply = res && res.workers ? res.workers[workerId] : null;
    } catch {
      return null;
    }
    if (!reply || !Array.isArray(reply.things)) return null;
    const things = new Map();
    for (const thing of reply.things) {
      if (thing && typeof thing.id === "string") things.set(thing.id, thing);
    }
    return things;
  }

  /**
   * Reads devices for one sample: each worker's cache is listed once and
   * shared by its miners and meters. `read(kind, id)` answers a miner's
   * figures, a meter's power in W, or null (offline). `missing` collects, by
   * worker, the devices its list left out; `listed` the workers whose list answered.
   */
  function sampleReader() {
    const caches = new Map();
    const missing = new Map();
    const listed = new Set();
    const cacheOf = (workerId) => {
      if (!caches.has(workerId)) caches.set(workerId, readCache(workerId));
      return caches.get(workerId);
    };
    const read = async (kind, id) => {
      const workerId = state.devices.get(id);
      const things = await cacheOf(workerId);
      if (things !== null) {
        uncached.delete(workerId);
        listed.add(workerId);
        const thing = things.get(id);
        if (thing === undefined) {
          if (!missing.has(workerId)) missing.set(workerId, []);
          missing.get(workerId).push(id);
          return null;
        }
        return kind === "miner" ? minerFromSnap(thing) : meterFromSnap(thing);
      }
      if (!uncached.has(workerId)) {
        uncached.add(workerId);
        logger.warn(
          config.liveFallback
            ? "worker %s serves no cached readings: pulling its devices"
            : "worker %s serves no cached readings: its devices read offline (set liveFallback to pull them)",
          workerId,
        );
      }
      if (!config.liveFallback) return null;
      const metrics = await pullMetrics(id);
      return metrics ? (await reader(kind, id))(metrics) : null;
    };
    return { read, missing, listed };
  }

  /**
   * Records the devices a sample read offline because their worker's list
   * left them out, and logs each worker's change once: when it starts leaving
   * devices out, when the set changes, and when it stops (it lists them all
   * again, serves no list, or is gone).
   */
  function noteMissing(missing, listed) {
    const parts = [];
    let count = 0;
    for (const [workerId, ids] of [...missing].sort(([a], [b]) => a.localeCompare(b))) {
      ids.sort();
      count += ids.length;
      const total = (state.workers.get(workerId) || []).length;
      const shown = ids.slice(0, 5).join(", ") + (ids.length > 5 ? ", ..." : "");
      parts.push(`worker ${workerId} left out ${ids.length} of ${total} (${shown})`);
      const key = ids.join(",");
      if (omitted.get(workerId) !== key) {
        omitted.set(workerId, key);
        logger.warn(
          "worker %s's list left out %d of its %d devices, read offline: %s",
          workerId,
          ids.length,
          total,
          shown,
        );
      }
    }
    for (const workerId of omitted.keys()) {
      if (missing.has(workerId)) continue;
      omitted.delete(workerId);
      if (listed.has(workerId)) logger.info("worker %s lists all its devices again", workerId);
      else if (!state.workers.has(workerId))
        logger.info(
          "worker %s is no longer discovered: its left-out devices are no longer counted",
          workerId,
        );
      // Else it served no list this sample, which the no-cache warning reports.
    }
    state.missingDevices = count;
    state.warning =
      count > 0 ? `${count} devices missing from their worker's list: ${parts.join("; ")}` : null;
  }

  /**
   * The devices the operator has put in maintenance, from the device metadata
   * the Kernel keeps (a read, `devices: read`). Empty when the Kernel can't
   * answer: those miners then read offline, as their workers report them.
   * No `limit`: `queryDevices` applies MDK's own cap, so the app doesn't pin it.
   */
  async function maintenanceDevices() {
    if (typeof client.queryDevices !== "function") {
      if (!warnedMaintenance) {
        warnedMaintenance = true;
        logger.warn("the Kernel client has no queryDevices: maintenance reads offline");
      }
      return new Set();
    }
    try {
      const res = await client.queryDevices({
        query: { "metadata.container": MAINTENANCE_CONTAINER },
        fields: { deviceId: 1 },
      });
      if (res && typeof res.error === "string") throw new Error(res.error);
      const devices = res && Array.isArray(res.devices) ? res.devices : [];
      warnedMaintenance = false;
      return new Set(devices.map((d) => d && d.deviceId).filter((id) => typeof id === "string"));
    } catch (err) {
      if (!warnedMaintenance) {
        warnedMaintenance = true;
        logger.warn("device metadata unavailable, maintenance reads offline: %s", err.message);
      }
      return new Set();
    }
  }

  async function sampleMiners(ts, read) {
    const rows = [];
    const maintenance = await maintenanceDevices();
    for (const { unit, ids } of unitDevices()) {
      const rollups = new Map();
      // oxlint-disable-next-line no-await-in-loop -- one unit at a time keeps at most PULL_CONCURRENCY pulls in flight
      const results = await mapLimit(ids, PULL_CONCURRENCY, (id) => read("miner", id));
      for (const [i, m] of results.entries()) {
        // A miner that does not answer is offline; its model falls back to the unit's.
        const modelKey = (m && m.model) || unit.model || "unknown";
        const model = config.catalogue.find(modelKey);
        const id = model ? model.id : modelKey;
        const deviceId = ids[i];
        if (!rollups.has(id)) rollups.set(id, emptyRollup(unit.id, id));
        const r = rollups.get(id);
        r.total += 1;
        const inMaintenance = maintenance.has(deviceId);
        if (!m) {
          r[inMaintenance ? "maintenance" : "offline"] += 1;
          continue;
        }
        const status = m.status || (m.hashrateThs > 0 ? "online" : "offline");
        r.powerW += m.powerW;
        if (status === "online") {
          // What a miner reads still counts when the operator marked it maintenance: one that
          // still hashes adds its hashrate and its mining power with its power, so Energy,
          // Hashrate and Efficiency agree.
          r.hashrateThs += m.hashrateThs;
          r.miningPowerW += m.powerW;
        }
        // The operator's mark wins over the miner's status and power mode.
        if (inMaintenance) r.maintenance += 1;
        else if (status === "online") {
          const mode = m.powerMode === "low" || m.powerMode === "high" ? m.powerMode : "normal";
          r[mode] += 1;
        } else {
          r[status] += 1;
        }
      }
      for (const r of rollups.values())
        rows.push({ ts, intervalS: config.sampleIntervalSec, ...r });
    }
    if (rows.length) store.writeMinerSamples(rows);
    return rows;
  }

  async function sampleMeters(ts, read) {
    const wired = config.meters.filter((m) => state.devices.has(m.device));
    const rows = [];
    await mapLimit(wired, PULL_CONCURRENCY, async (meter) => {
      const powerW = await read("meter", meter.device);
      if (powerW !== null)
        rows.push({ ts, meter: meter.device, intervalS: config.sampleIntervalSec, powerW });
    });
    if (rows.length) store.writeMeterSamples(rows);
  }

  async function pullChannel(deviceId, type, params) {
    const tel = await client.pullTelemetry(deviceId, { type, ...params }, { timeout: 30000 });
    if (!tel || tel.error) throw new Error((tel && tel.error) || "ERR_NO_RESPONSE");
    return tel.value;
  }

  /**
   * Pool earnings in [start, end] as payouts, from the pool worker's
   * `transactions` channel (the Ocean worker's contract declares it): daily
   * rows of the pool's earnings log. Each entry is one block's net earning;
   * pools do not report a subsidy / fee split.
   */
  async function pullPoolPayouts(deviceId, start, end) {
    const tel = await client.pullTelemetry(
      deviceId,
      { type: "transactions", start, end },
      { timeout: 30000 },
    );
    if (!tel || tel.error) throw new Error((tel && tel.error) || "ERR_NO_RESPONSE");
    // Since 0.14 the Kernel answers `{ error }` when it cannot reach the worker
    // (above); a worker that answers without a value is still refused here.
    if (!("value" in tel)) throw new Error("ERR_POOL_NO_RESPONSE");
    if (!Array.isArray(tel.value)) throw new Error("ERR_POOL_BAD_TRANSACTIONS");
    return tel.value
      .flatMap((day) => (Array.isArray(day.transactions) ? day.transactions : []))
      .filter(
        (t) =>
          t &&
          t.block_hash !== undefined &&
          Number.isFinite(t.ts) &&
          Number.isFinite(t.satoshis_net_earned),
      )
      .map((t) => ({
        id: t.block_hash,
        ts: t.ts * 1000,
        amountBtc: t.satoshis_net_earned / 1e8,
        // The pool service's log has no subsidy / fee split; the report estimates it.
        subsidyBtc: null,
        feeBtc: null,
        poolFeeBtc: Number.isFinite(t.fees_collected_satoshis)
          ? t.fees_collected_satoshis / 1e8
          : null,
      }));
  }

  // Fills [from, now] in chunks, oldest first, so a long first backfill makes progress.
  async function backfill(from, fn) {
    const now = Date.now();
    for (let start = from; start < now; start += BACKFILL_CHUNK_MS) {
      // oxlint-disable-next-line no-await-in-loop -- chunks are written in order, so an interrupted backfill resumes
      await fn(start, Math.min(start + BACKFILL_CHUNK_MS, now));
    }
  }

  const historyStart = () => Date.now() - config.historyDays * DAY;

  async function syncPool() {
    if (!config.pool || !state.devices.has(config.pool.device)) {
      state.sources.pool = false;
      return;
    }
    const last = store.lastPayoutTs();
    // Re-read the last two days: a pool can amend a recent payout.
    const from = last ? Math.max(historyStart(), last - 2 * DAY) : historyStart();
    await backfill(from, async (start, end) => {
      store.writePayouts(await pullPoolPayouts(config.pool.device, start, end));
    });
    state.sources.pool = true;
  }

  async function syncMarket() {
    if (!config.market || !state.devices.has(config.market.device)) {
      state.sources.market = false;
      return;
    }
    const device = config.market.device;
    // Each series resumes a day before its last stored point, so a sync only
    // re-reads the latest day (which the API can still revise).
    const since = (last) => ({
      start: last ? Math.max(historyStart(), last - DAY) : historyStart(),
      end: Date.now(),
    });
    const prices = await pullChannel(device, "price_history", since(store.lastPriceTs()));
    store.writePrices(prices.filter((p) => Number.isFinite(p.ts) && Number.isFinite(p.usd)));
    const hashrates = await pullChannel(
      device,
      "network_hashrate",
      since(store.lastNetworkTs("hashrateHs")),
    );
    store.writeNetwork(hashrates.map((h) => ({ ts: h.ts, hashrateHs: h.hashrateHs })));
    const hashprices = await pullChannel(
      device,
      "hashprice",
      since(store.lastNetworkTs("btcPerPhsDay")),
    );
    store.writeNetwork(
      hashprices.map((h) => ({
        ts: h.ts,
        btcPerPhsDay: h.btcPerPhsDay,
        usdPerPhsDay: h.usdPerPhsDay,
      })),
    );
    const feeShares = await pullChannel(
      device,
      "fee_share",
      since(store.lastNetworkTs("feeShare")),
    );
    store.writeNetwork(feeShares.map((f) => ({ ts: f.ts, feeShare: f.feeShare })));
    const feeRates = await pullChannel(
      device,
      "fee_rate",
      since(store.lastNetworkTs("feeRateSatsVb")),
    );
    store.writeNetwork(feeRates.map((f) => ({ ts: f.ts, feeRateSatsVb: f.feeRateSatsVb })));
    state.sources.market = true;
  }

  async function sync() {
    let failed = false;
    for (const [name, fn] of [
      ["pool", syncPool],
      ["market", syncMarket],
    ]) {
      try {
        // oxlint-disable-next-line no-await-in-loop -- one source at a time, each failing on its own
        await fn();
        state.sourceErrors[name] = null;
      } catch (err) {
        failed = true;
        state.sources[name] = false;
        state.sourceErrors[name] = err.message;
        logger.error("%s sync failed: %s", name, err.message);
      }
    }
    state.lastSyncAt = failed ? Date.now() - SYNC_INTERVAL_MS + SYNC_RETRY_MS : Date.now();
  }

  /** One sample of miners and meters now, plus a pool/market sync when it is due. */
  async function sampleNow() {
    if (sampling) return sampling;
    sampling = (async () => {
      const intervalMs = config.sampleIntervalSec * 1000;
      const ts = Math.floor(Date.now() / intervalMs) * intervalMs;
      try {
        await discover();
        const { read, missing, listed } = sampleReader();
        await sampleMiners(ts, read);
        await sampleMeters(ts, read);
        noteMissing(missing, listed);
        state.lastSampleAt = Date.now();
        state.lastError = null;
      } catch (err) {
        state.kernelConnected = !String(err.message).startsWith("ERR_MDK_CLIENT_UNAVAILABLE");
        state.lastError = err.message;
        // The failed sample read nothing: the last one's missing devices no longer apply.
        state.missingDevices = 0;
        state.warning = null;
        logger.error("sample failed: %s", err.message);
      }
      if (state.kernelConnected && !syncing && Date.now() - state.lastSyncAt >= SYNC_INTERVAL_MS) {
        syncing = sync().finally(() => {
          syncing = null;
        });
      }
    })().finally(() => {
      sampling = null;
    });
    return sampling;
  }

  /** A sample on demand, unless the last one is recent enough to answer for it. */
  async function refresh() {
    if (sampling) return sampling;
    if (state.lastSampleAt !== null && Date.now() - state.lastSampleAt < REFRESH_MIN_AGE_MS)
      return undefined;
    return sampleNow();
  }

  return {
    state,
    sampleNow,
    refresh,
    /** Waits for an in-flight pool/market sync, if any. */
    settled: () => syncing || Promise.resolve(),
    start() {
      if (timer) return;
      void sampleNow();
      timer = setInterval(sampleNow, config.sampleIntervalSec * 1000);
      timer.unref();
    },
    stop() {
      clearInterval(timer);
      timer = null;
    },
  };
}

module.exports = { createCollector };
