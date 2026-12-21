// The three metric pages (Hashrate, Energy, Efficiency) share one template; a
// metric says which figure it reads and how it scales.
import type { UnitScale } from "@tetherto/mdk-react-devkit";
import { HASHRATE_TH_S_SCALES, POWER_W_SCALES, UNITS } from "@tetherto/mdk-react-devkit";
import type { Cut, NominalFigures, OperationsFigures } from "../api/contract";

export type MetricKey = "hashrate" | "power" | "efficiency";

export type Metric = {
  key: MetricKey;
  label: string;
  cut: (f: OperationsFigures) => Cut;
  nominal: (n: NominalFigures) => number | null;
  /** Whether its trend charts draw the dashed nominal line; the design has none for power. */
  nominalLine: boolean;
  /** The units the metric is shown in, smallest first, for MDK's `scaleSeriesToUnit` / `scaleToUnit`. */
  scales: readonly UnitScale[];
};

export const METRICS: Record<MetricKey, Metric> = {
  hashrate: {
    key: "hashrate",
    label: "Hashrate",
    cut: (f) => f.hashrateThs,
    nominal: (n) => n.hashrateThs,
    nominalLine: true,
    scales: HASHRATE_TH_S_SCALES,
  },
  power: {
    key: "power",
    label: "Power Consumption",
    cut: (f) => f.powerW,
    nominal: (n) => n.powerW,
    nominalLine: false,
    scales: POWER_W_SCALES,
  },
  efficiency: {
    key: "efficiency",
    label: "Efficiency",
    cut: (f) => f.efficiencyWThs,
    nominal: (n) => n.efficiencyWThs,
    nominalLine: true,
    // One unit, whatever the size.
    scales: [{ unit: UNITS.EFFICIENCY_W_PER_TH_S, factor: 1 }],
  },
};
