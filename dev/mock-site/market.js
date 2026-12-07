"use strict";

// The mock market: the mempool.space API routes workers/mempool reads, in
// mempool's shapes, from the simulation. The real worker reads it through its
// `baseUrl`, as the real Ocean worker reads the Ocean mock. A day's block
// rewards are the subsidy plus sim.feePerBlockBtc over sim.networkHashrateEhs,
// the figures the pool's payouts are made of, so network hashprice and the
// site's hash revenue agree.
//
// devices.js hosts it on fleet.json's `marketMockPort`, unless `marketLive`
// points the worker at mempool.space instead.

const fastify = require("fastify");
const sim = require("./sim");

const HASHRATE_DAYS = 3 * 365;
const BLOCKS_DAYS = 2 * 365;
const PRICE_DAYS = 3 * 365;
// Hourly prices over the last days, daily before, as mempool serves them.
const HOURLY_PRICE_DAYS = 90;
// The height at a reference date, for the rows' avgHeight (the worker ignores it).
const REF_TS = Date.UTC(2026, 9, 1);
const REF_HEIGHT = 917000;

const sats = (btc) => Math.round(btc * 1e8);
const secs = (ms) => Math.floor(ms / 1000);
const heightAt = (ts) => REF_HEIGHT + Math.round(((ts - REF_TS) / sim.DAY) * sim.BLOCKS_PER_DAY);

/** UTC day starts from `days` days back to today's. */
function daysBack(now, days) {
  const today = Math.floor(now / sim.DAY) * sim.DAY;
  const out = [];
  for (let day = today - days * sim.DAY; day <= today; day += sim.DAY) out.push(day);
  return out;
}

// A day's median fee rate, following its fees per block: 2 to 40 sats/vB.
const medianFeeRate = (day) => 2 + (38 * (sim.feePerBlockBtc(day) - 0.015)) / 0.035;

function priceHistory(now) {
  const hourlyFrom = Math.floor((now - HOURLY_PRICE_DAYS * sim.DAY) / sim.DAY) * sim.DAY;
  const prices = daysBack(now, PRICE_DAYS)
    .filter((day) => day < hourlyFrom)
    .map((day) => ({ time: secs(day), USD: sim.btcPriceUsd(day) }));
  for (let ts = hourlyFrom; ts <= now; ts += sim.HOUR)
    prices.push({ time: secs(ts), USD: sim.btcPriceUsd(ts) });
  return { prices, exchangeRates: {} };
}

function createMarketServer() {
  const app = fastify();
  app.get("/api/v1/prices", async () => {
    const now = Date.now();
    return { time: secs(now), USD: sim.btcPriceUsd(now) };
  });
  app.get("/api/v1/historical-price", async () => priceHistory(Date.now()));
  app.get("/api/v1/mining/hashrate/3y", async () => {
    const hashrates = daysBack(Date.now(), HASHRATE_DAYS).map((day) => ({
      timestamp: secs(day),
      avgHashrate: sim.networkHashrateEhs(day) * 1e18,
    }));
    return {
      hashrates,
      difficulty: [],
      currentHashrate: hashrates.at(-1).avgHashrate,
      currentDifficulty: 0,
    };
  });
  app.get("/api/v1/mining/blocks/rewards/2y", async () =>
    daysBack(Date.now(), BLOCKS_DAYS).map((day) => ({
      avgHeight: heightAt(day),
      timestamp: secs(day),
      avgRewards: sats(sim.SUBSIDY_BTC + sim.feePerBlockBtc(day)),
    })),
  );
  app.get("/api/v1/mining/blocks/fees/2y", async () =>
    daysBack(Date.now(), BLOCKS_DAYS).map((day) => ({
      avgHeight: heightAt(day),
      timestamp: secs(day),
      avgFees: sats(sim.feePerBlockBtc(day)),
    })),
  );
  app.get("/api/v1/mining/blocks/fee-rates/2y", async () =>
    daysBack(Date.now(), BLOCKS_DAYS).map((day) => {
      const median = medianFeeRate(day);
      const at = (scale) => Math.round(median * scale * 100) / 100;
      return {
        avgHeight: heightAt(day),
        timestamp: secs(day),
        avgFee_0: at(0.2),
        avgFee_10: at(0.5),
        avgFee_25: at(0.75),
        avgFee_50: at(1),
        avgFee_75: at(1.5),
        avgFee_90: at(2.5),
        avgFee_100: at(10),
      };
    }),
  );
  return app;
}

module.exports = { createMarketServer };
