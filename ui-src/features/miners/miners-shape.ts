import type {
  MinerStatus,
  MinersSnapshot,
  ModelSnapshot,
  SnapshotCount,
  SnapshotCounts,
} from "../../api/contract";
import { SNAPSHOT_COUNTS, snapshotCountsSchema } from "../../api/contract";
import { seriesColor } from "../../lib/colors";

export const MINERS_TABS = ["all", "offline", "maintenance"] as const;
export type MinersTab = (typeof MINERS_TABS)[number];

type TabSpec = {
  label: string;
  /** Title of the total tile. */
  total: string;
  /** What the tab says when none of the latest snapshot's miners count. */
  none: string;
  /** The snapshot count the doughnut slices. */
  count: "total" | "offline" | "maintenance";
  /** The statuses the trend shows; every status when absent. */
  statuses?: readonly MinerStatus[];
};

export const MINERS_TAB_SPECS: Record<MinersTab, TabSpec> = {
  all: {
    label: "All Miners",
    total: "Total Miner Count",
    none: "No miners in the latest snapshot.",
    count: "total",
  },
  offline: {
    label: "Miners Offline",
    total: "Miners Offline",
    none: "No miners offline right now.",
    count: "offline",
    statuses: ["offline"],
  },
  maintenance: {
    label: "Miners in Maintenance",
    total: "Miners in Maintenance",
    none: "No miners in maintenance right now.",
    count: "maintenance",
    statuses: ["maintenance"],
  },
};

/**
 * One doughnut slice per miner type with any miner `count` counts, as of the snapshot. A type
 * with none has no slice: it would add a 0% legend entry. Colours stay per type across tabs.
 */
export type MinerSlices = {
  slices: Array<{ label: string; value: number; color: string }>;
  total: number;
  empty: boolean;
  ts: number | null;
};

export const toMinerSlices = (snapshot: MinersSnapshot, count: TabSpec["count"]): MinerSlices => {
  const slices = snapshot.models
    .map((m: ModelSnapshot, i) => ({
      label: m.displayName,
      value: m[count],
      color: seriesColor(i),
    }))
    .filter((s) => s.value > 0);
  return {
    slices,
    total: slices.reduce((n, s) => n + s.value, 0),
    empty: snapshot.models.length === 0,
    ts: snapshot.ts,
  };
};

/** A snapshot count by status or power mode: every count but the total. */
export type ModeCount = Exclude<SnapshotCount, "total">;

const MODE_COUNT_LABELS: Record<ModeCount, string> = {
  offline: "Offline",
  error: "Error",
  sleep: "Sleep",
  low: "Low",
  normal: "Normal",
  high: "High",
  maintenance: "Maintenance",
};

const isModeCount = (key: SnapshotCount): key is ModeCount => key !== "total";

/** The status and power mode counts in the contract's order, with their names. */
export const MODE_COUNTS: ReadonlyArray<{ key: ModeCount; label: string }> = SNAPSHOT_COUNTS.filter(
  isModeCount,
).map((key) => ({ key, label: MODE_COUNT_LABELS[key] }));

/** A mining unit's miners by power mode, and its power; no counts with none of its miners sampled. */
export type UnitPowerSummary = { id: string; name: string; counts: SnapshotCounts | null };

export type UnitPowerSummaries = { units: UnitPowerSummary[]; ts: number | null };

/** Every configured mining unit, in the snapshot's order. */
export const toUnitPowerSummaries = (snapshot: MinersSnapshot): UnitPowerSummaries => ({
  units: snapshot.units.map((u) => {
    // The contract leaves every count out for a unit with no miners sampled.
    const counts = snapshotCountsSchema.safeParse(u);
    return { id: u.id, name: u.name, counts: counts.success ? counts.data : null };
  }),
  ts: snapshot.ts,
});
