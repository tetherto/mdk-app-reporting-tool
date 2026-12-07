"use strict";

// Per miner-worker package: which mock server plays its devices, what that
// mock needs beyond a host and a port, and how to set one mock to what the
// simulation says its miner is doing.
//
// Everything vendor-specific about playing a miner lives here, so adding a
// mining unit on a new worker is one entry in each map (and a model in
// dev/config/hardware-catalogue.json). dev/mock-site/devices.js starts the
// servers and drives them from the simulation on a timer.

const MOCKS = {
  "antminer-mdk-worker": require("antminer-mdk-worker/mock/cgi-server"),
  "whatsminer-mdk-worker": require("whatsminer-mdk-worker/mock/api-v3-server"),
  "sealminer-mdk-worker": require("sealminer-mdk-worker/mock/server"),
};
// The SealMiner mock derives its reported hashrate from the state below; its
// own function for that is reused rather than copied (see applySealminer).
const sealminerState = require("sealminer-mdk-worker/mock/state");

// Antminer firmware work modes (bitmain-work-mode).
const ANTMINER_MODE = { normal: 0, sleep: 1, high: 2, low: 3 };
// SealMiner mining modes (bdminer Mining Mode), and the Error Code word a
// faulted mock reports.
const SEALMINER_MODE = { normal: "normal", high: "high_performance", low: "low_power" };
const SEALMINER_FAULT_CODE = "0x00000101";

function applyAntminer(state, s) {
  const ghs = s.hashrateThs * 1000;
  for (const block of [state.summary, state.stats]) {
    block.rate_5s = ghs;
    block.rate_30m = ghs;
    block.rate_avg = ghs;
  }
  state.stats.watt = s.powerW;
  state.stats["miner-mode"] =
    s.status === "sleeping" ? ANTMINER_MODE.sleep : ANTMINER_MODE[s.powerMode || "normal"];
  state.warnings =
    s.status === "error"
      ? [{ code: "R:1", cause: "Simulated fault", suggestion: "None: mock site" }]
      : [];
}

function applyWhatsminer(state, s) {
  const summary = state.summary;
  for (const key of ["hash-average", "hash-1min", "hash-15min", "hash-realtime"])
    summary[key] = s.hashrateThs;
  summary["power-realtime"] = s.powerW;
  summary["power-5min"] = s.powerW;
  state.setting["power-mode"] = s.powerMode || "normal";
  state.deviceInfo["error-code"] = s.status === "error" ? [{ 2010: "Simulated fault" }] : [];
}

function applySealminer(state, s) {
  // The 4028 API reports the power manager's state, not a fault: `running` is
  // the only hashing state, `suspended` is operator-requested (the mock then
  // reports 0 W, where the simulation idles a sleeping miner at 20 W), and a
  // failed resume is how a stopped miner that needs an operator reads.
  state.pmState =
    s.status === "sleeping" ? "suspended" : s.status === "error" ? "resume_failed" : "running";
  state.errorCode = s.status === "error" ? SEALMINER_FAULT_CODE : "";
  state.miningMode = SEALMINER_MODE[s.powerMode] || "normal";
  // The firmware scales hashrate by the mining mode itself, and the simulation
  // has already done that, so divide the mock's own factor back out instead of
  // scaling twice. Asking the mock what a 1 MH/s rating reports keeps the
  // factors in one place: its table, not a copy of it here.
  state.cfg.ratedMhs = 1;
  const modeFactor = sealminerState.currentMhs(state) || 1;
  state.cfg.ratedMhs = (s.hashrateThs * 1e6) / modeFactor;
  // Reported as both the mains draw (PSU Input Power) and the power limit.
  state.powerLimit = s.powerW;
}

const APPLY = {
  "antminer-mdk-worker": applyAntminer,
  "whatsminer-mdk-worker": applyWhatsminer,
  "sealminer-mdk-worker": applySealminer,
};

// What each mock server needs beyond its host and port: the credentials it
// checks, or the hardware profile it plays.
const MOCK_OPTS = {
  "antminer-mdk-worker": (opts) => ({ username: opts.username, password: opts.password }),
  // The Whatsminer mock merges its default state shallowly, so without a copy
  // every mock would share (and overwrite) one summary and one setting.
  "whatsminer-mdk-worker": (opts) => {
    const { DEFAULT_STATE } = MOCKS["whatsminer-mdk-worker"];
    return {
      password: opts.password,
      state: {
        summary: structuredClone(DEFAULT_STATE.summary),
        setting: { ...DEFAULT_STATE.setting },
      },
    };
  },
  // The series picks which measured product the mock plays: A3 air-cooled.
  "sealminer-mdk-worker": (opts) => ({ series: opts.series }),
};

module.exports = {
  MOCKS,
  APPLY,
  MOCK_OPTS,
  applyAntminer,
  applyWhatsminer,
  applySealminer,
};
