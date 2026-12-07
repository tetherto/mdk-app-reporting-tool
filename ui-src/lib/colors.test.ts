import { CHART_COLORS, MINER_STATUS_CHART_COLORS } from "@tetherto/mdk-react-devkit";
import { describe, expect, it } from "vitest";

import { COLORS, PALETTE, seriesColor } from "./colors";

describe("chart colours", () => {
  it("takes every named colour from MDK's chart colours, or its status chart colours", () => {
    const allowed = new Set<string>([
      ...Object.values(CHART_COLORS),
      ...Object.values(MINER_STATUS_CHART_COLORS),
    ]);
    const outside = Object.entries(COLORS).filter(([, color]) => !allowed.has(color));
    expect(outside).toEqual([]);
  });

  it("draws the breakdowns from the chart colours", () => {
    const chart = new Set<string>(Object.values(CHART_COLORS));
    expect(PALETTE.filter((color) => !chart.has(color))).toEqual([]);
  });

  it("goes round the palette for a breakdown's series", () => {
    expect(seriesColor(0)).toBe(PALETTE[0]);
    expect(seriesColor(PALETTE.length + 1)).toBe(PALETTE[1]);
  });
});
