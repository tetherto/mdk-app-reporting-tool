import type { DataTableColumnDef } from "@tetherto/mdk-react-devkit";
import { DataTable, POWER_W_SCALES, scaleToUnit, Tag } from "@tetherto/mdk-react-devkit";

import type { MinersSnapshot, ModelSnapshot } from "../../api/contract";
import { Widget, widgetState } from "../../components/widget";
import { COLORS } from "../../lib/colors";
import { formatNumber, formatScaled } from "../../lib/format";
import type { ModeCount } from "./miners-shape";
import { MODE_COUNTS } from "./miners-shape";
import { SnapshotBar } from "./snapshot-bar";
import { useMinersSnapshot } from "./use-miners-snapshot";

const count = (key: ModeCount, header: string): DataTableColumnDef<ModelSnapshot> => ({
  id: key,
  header,
  size: 104,
  accessorFn: (row) => row[key],
  // A count on a fill of its status or power mode's colour, as wide as its column, as in the design.
  cell: ({ row }) => (
    <Tag className="reporting-count" color={COLORS[key]} title={header}>
      {formatNumber(row.original[key], 0)}
    </Tag>
  ),
});

const COLUMNS: Array<DataTableColumnDef<ModelSnapshot>> = [
  {
    accessorKey: "displayName",
    header: "Miner Type",
    size: 260,
    cell: ({ row }) => (
      <div className="reporting-model">
        <span>{row.original.displayName}</span>
        <span className="reporting-model__meta">
          {formatNumber(row.original.total, 0)} miners ·{" "}
          {formatScaled(scaleToUnit(row.original.powerW, POWER_W_SCALES))}
        </span>
      </div>
    ),
  },
  ...MODE_COUNTS.map((m) => count(m.key, m.label)),
];

const noModels = (s: MinersSnapshot): boolean => s.models.length === 0;

const snapshotMessage = (takenAt: string | null): string =>
  takenAt === null
    ? "No snapshot yet. Refresh to load it."
    : `Miner power modes as of ${takenAt}. Refresh to load the latest snapshot.`;

/**
 * Miners per type by power mode, as of the latest snapshot: only types present in the fleet.
 * As in the design: the title as a section heading, the Snapshot data banner (when it was
 * taken, and Refresh), then the table.
 */
export const PowerModeTable = ({ timezone }: { timezone: string }) => {
  const view = useMinersSnapshot();
  return (
    <Widget
      title="Power Mode by Miner Type"
      className="reporting-power-modes"
      state={widgetState(view, noModels)}
      emptyMessage="No miners in the latest snapshot."
    >
      {view.status === "ready" ? (
        <>
          <SnapshotBar
            ts={view.data.ts}
            timezone={timezone}
            title="Snapshot data"
            message={snapshotMessage}
          />
          <DataTable<ModelSnapshot>
            data={view.data.models}
            columns={COLUMNS}
            getRowId={(r) => r.id}
          />
        </>
      ) : null}
    </Widget>
  );
};
