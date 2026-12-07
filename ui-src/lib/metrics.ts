// The three metric pages (Hashrate, Energy, Efficiency) share one template; a
// metric says which figure it reads and how it scales.
import type { Cut, NominalFigures, OperationsFigures } from "../api/contract";
import type { UnitScale } from "@tetherto/mdk-react-devkit";
import { HASHRATE_TH_S_SCALES, POWER_W_SCALES, UNITS } from "@tetherto/mdk-react-devkit";

export type MetricKey = "hashrate" | "power" | "efficiency";

export type Metric = {
  key: MetricKey;
  label: string;
  cut: (f: OperationsFigures) => Cut;
  nominal: (n: NominalFigures) => number | null;
  /** The units the metric is shown in, smallest first, for MDK's `scaleSeriesToUnit` / `scaleToUnit`. */
  scales: readonly UnitScale[];
};

export const METRICS: Record<MetricKey, Metric> = {
  hashrate: {
    key: "hashrate",
    label: "Hashrate",
    cut: (f) => f.hashrateThs,
    nominal: (n) => n.hashrateThs,
    scales: HASHRATE_TH_S_SCALES,
  },
  power: {
    key: "power",
    label: "Power Consumption",
    cut: (f) => f.powerW,
    nominal: (n) => n.powerW,
    scales: POWER_W_SCALES,
  },
  efficiency: {
    key: "efficiency",
    label: "Efficiency",
    cut: (f) => f.efficiencyWThs,
    nominal: (n) => n.efficiencyWThs,
    // One unit, whatever the size.
    scales: [{ unit: UNITS.EFFICIENCY_W_PER_TH_S, factor: 1 }],
  },
};
