"use strict";

const context = require("../lib/context");
const { sources } = require("../lib/sources");
const { describeModels } = require("../lib/reports/operations");

// The site as the pages need it: name, timezone, mining units, miner types,
// which sources are wired and how far back history goes.
//
// The one route that answers while the app is unconfigured, rather than
// throwing like the reports: it is what every page loads first, so it carries
// the files to write instead.
module.exports = async function site() {
  const problem = context.problem();
  if (problem) return { configured: false, problem };

  const { config, store, collector } = context.get();
  const models = new Set(store.latestMinerSamples().map((r) => r.model));
  return {
    configured: true,
    site: config.site,
    miningUnits: config.miningUnits.map((u) => ({ id: u.id, name: u.name })),
    models: describeModels(models, config.catalogue),
    meters: config.meters.map((m) => ({ id: m.device, label: m.label, siteMeter: m.siteMeter })),
    sources: sources(store, config, collector),
    history: { firstTs: store.firstMinerSampleTs(), lastTs: store.lastMinerSampleTs() },
    collector: {
      kernelConnected: collector.state.kernelConnected,
      lastSampleAt: collector.state.lastSampleAt,
      // error: the last sample failed. degraded: it read devices offline that
      // their worker's list left out.
      status:
        collector.state.lastError !== null
          ? "error"
          : collector.state.missingDevices > 0
            ? "degraded"
            : "ok",
      lastError: collector.state.lastError,
      missingDevices: collector.state.missingDevices,
      warning: collector.state.warning,
      sampleIntervalSec: config.sampleIntervalSec,
    },
  };
};
