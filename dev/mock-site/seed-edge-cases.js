"use strict";

// The dev/edge stack's seed: the mock site's history with the edge-case
// preset (presets.js). Named by dev/edge/mdk.yaml's app config.

const { seed } = require("./seed");

module.exports = { seed: (app) => seed(app, { preset: "edge-cases" }) };
