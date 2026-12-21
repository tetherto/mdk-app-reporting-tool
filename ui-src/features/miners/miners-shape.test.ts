import { describe, expect, it } from "vitest";

import type { MinersSnapshot } from "../../api/contract";
import { SNAPSHOT_COUNTS } from "../../api/contract";
import { MODE_COUNTS, toMinerSlices, toUnitPowerSummaries } from "./miners-shape";

const counts = {
  total: 0,
  offline: 0,
  error: 0,
  sleep: 0,
  low: 0,
  normal: 0,
  high: 0,
  maintenance: 0,
  powerW: 0,
};
const model = { vendor: null, nominalHashrateThs: null, nominalPowerW: null };

const snapshot: MinersSnapshot = {
  ts: 1_792_000_000_000,
  intervalS: 60,
  models: [
    { ...model, ...counts, id: "s23", displayName: "Antminer S23", total: 50, offline: 2 },
    { ...model, ...counts, id: "m70s", displayName: "WhatsMiner M70S", total: 30, offline: 0 },
  ],
  units: [],
  site: { ...counts, total: 80, offline: 2 },
};

describe("MODE_COUNTS", () => {
  it("names every snapshot count but the total, in the contract's order", () => {
    expect(MODE_COUNTS.map((c) => c.key)).toEqual(SNAPSHOT_COUNTS.filter((k) => k !== "total"));
    expect(MODE_COUNTS.every((c) => c.label.length > 0)).toBe(true);
  });
});

describe("toMinerSlices", () => {
  it("slices the chosen count per miner type, leaving out types with none, with the total", () => {
    const slices = toMinerSlices(snapshot, "offline");

    expect(slices.slices.map((s) => [s.label, s.value])).toEqual([["Antminer S23", 2]]);
    expect(slices.total).toBe(2);
    expect(slices.ts).toBe(snapshot.ts);
  });

  it("keeps each type's colour whichever types are left out", () => {
    const all = toMinerSlices(snapshot, "total");
    const offline = toMinerSlices(
      {
        ...snapshot,
        models: snapshot.models.map((m) => ({ ...m, offline: m.id === "m70s" ? 3 : 0 })),
      },
      "offline",
    );

    expect(offline.slices.map((s) => s.label)).toEqual(["WhatsMiner M70S"]);
    expect(offline.slices[0]?.color).toBe(all.slices[1]?.color);
  });

  it("is empty before the first snapshot", () => {
    const slices = toMinerSlices({ ts: null, models: [], units: [], site: null }, "total");
    expect(slices).toEqual({ slices: [], total: 0, empty: true, ts: null });
  });
});

describe("toUnitPowerSummaries", () => {
  it("keeps every unit, with no counts for a unit with no miners sampled", () => {
    const summaries = toUnitPowerSummaries({
      ...snapshot,
      units: [
        {
          ...counts,
          id: "mu-1",
          name: "Unit 1",
          total: 40,
          normal: 38,
          offline: 2,
          powerW: 120_000,
        },
        { id: "mu-2", name: "Unit 2" },
      ],
    });

    expect(summaries.ts).toBe(snapshot.ts);
    expect(summaries.units).toEqual([
      {
        id: "mu-1",
        name: "Unit 1",
        counts: { ...counts, total: 40, normal: 38, offline: 2, powerW: 120_000 },
      },
      { id: "mu-2", name: "Unit 2", counts: null },
    ]);
  });
});
