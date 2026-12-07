import { describe, expect, it } from "vitest";

import { exportOf, isFunction, isRecord, pluginModule } from "./plugin-module";

// The mock site's miners only tell the truth if each vendor's mock reports back
// what the simulation said. The SealMiner mock is the one that can disagree
// silently: its firmware scales hashrate by the mining mode, so writing the
// simulation's already-scaled hashrate next to a mode would report it scaled
// twice — a fleet quietly 15% off its own history, in one mining unit.

const drivers = pluginModule("dev/mock-site/drivers.js");
const fleet = pluginModule("dev/mock-site/fleet.json");
const applySealminer = exportOf("dev/mock-site/drivers.js", "applySealminer");
const applyAntminer = exportOf("dev/mock-site/drivers.js", "applyAntminer");
const applyWhatsminer = exportOf("dev/mock-site/drivers.js", "applyWhatsminer");

/** The SealMiner mock's own state module, which the driver writes into. */
const sealminer = pluginModule("dev/node_modules/sealminer-mdk-worker/mock/state");

const fn = (holder: unknown, key: string) =>
  isRecord(holder) && isRecord(holder[key]) ? holder[key] : {};

/** What the SealMiner worker reads back after the driver has written `s`. */
function sealminerReads(s: Record<string, unknown>) {
  const create = isRecord(sealminer) ? sealminer.createState : undefined;
  const build = isRecord(sealminer) ? sealminer.buildStats : undefined;
  if (!isFunction(create) || !isFunction(build)) throw new Error("mock state module changed");
  const state = create({ series: "A3" });
  applySealminer(state, s);
  const stats = build(state);
  if (!isRecord(stats)) throw new Error("no stats");
  return {
    hashrateThs: Number(stats["MHS(1m)"]) / 1e6,
    powerW: stats["PSU Input Power"],
    miningMode: stats["Mining Mode"],
    pmState: stats["PM State"],
    errorCode: stats["Error Code"],
  };
}

describe("every mining unit has a driver", () => {
  const units = isRecord(fleet) && Array.isArray(fleet.units) ? fleet.units : [];

  it("covers each package the fleet names", () => {
    expect(units.length).toBeGreaterThan(0);
    for (const unit of units) {
      const pkg = isRecord(unit) ? String(unit.package) : "";
      expect(Object.keys(fn(drivers, "MOCKS"))).toContain(pkg);
      expect(Object.keys(fn(drivers, "APPLY"))).toContain(pkg);
      expect(Object.keys(fn(drivers, "MOCK_OPTS"))).toContain(pkg);
    }
  });
});

describe("the SealMiner mock reports the simulation", () => {
  it.each([
    ["normal", 290, 3625, "Normal"],
    ["low", 232, 2827, "Low Power"],
    ["high", 319, 4277, "High Performance"],
  ])("a miner in %s mode", (powerMode, hashrateThs, powerW, mode) => {
    expect(sealminerReads({ status: "mining", powerMode, hashrateThs, powerW })).toEqual({
      hashrateThs,
      powerW,
      miningMode: mode,
      pmState: "Running",
      errorCode: "",
    });
  });

  it("reads a sleeping miner as suspended and a faulted one as a failed resume", () => {
    const sleeping = sealminerReads({
      status: "sleeping",
      powerMode: null,
      hashrateThs: 0,
      powerW: 20,
    });
    expect(sleeping.pmState).toBe("Suspended");
    expect(sleeping.hashrateThs).toBe(0);

    const faulted = sealminerReads({
      status: "error",
      powerMode: null,
      hashrateThs: 0,
      powerW: 362,
    });
    expect(faulted.pmState).toBe("Resume Failed");
    expect(faulted.hashrateThs).toBe(0);
    expect(faulted.errorCode).not.toBe("");
  });
});

describe("the Antminer and Whatsminer mocks report the simulation", () => {
  it("writes the Antminer's hashrate in GH/s, its watts and its work mode", () => {
    const state = { summary: {}, stats: {}, warnings: [] };
    applyAntminer(state, { status: "mining", powerMode: "high", hashrateThs: 350, powerW: 4128 });
    expect(state.summary).toMatchObject({ rate_5s: 350_000 });
    expect(state.stats).toMatchObject({ rate_5s: 350_000, watt: 4128, "miner-mode": 2 });
    expect(state.warnings).toEqual([]);

    applyAntminer(state, { status: "error", powerMode: null, hashrateThs: 0, powerW: 350 });
    expect(state.warnings).toHaveLength(1);
  });

  it("writes the Whatsminer's hashrate in TH/s, its watts and its power mode", () => {
    const state = { summary: {}, setting: {}, deviceInfo: {} };
    applyWhatsminer(state, { status: "mining", powerMode: "low", hashrateThs: 206, powerW: 2515 });
    expect(state.summary).toMatchObject({ "hash-realtime": 206, "power-realtime": 2515 });
    expect(state.setting).toMatchObject({ "power-mode": "low" });
    expect(state.deviceInfo).toMatchObject({ "error-code": [] });

    applyWhatsminer(state, { status: "error", powerMode: null, hashrateThs: 0, powerW: 322 });
    expect((state.deviceInfo as Record<string, unknown>)["error-code"]).toHaveLength(1);
  });
});
