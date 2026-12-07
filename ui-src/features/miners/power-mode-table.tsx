import type { DataTableColumnDef } from "@tetherto/mdk-react-devkit";
import { DataTable, POWER_W_SCALES, scaleToUnit, Tag } from "@tetherto/mdk-react-devkit";

import type { MinersSnapshot, ModelSnapshot, SnapshotCount } from "../../api/contract";
import { Widget, widgetState } from "../../components/widget";
import { COLORS } from "../../lib/colors";
import { formatNumber, formatScaled, snapshotTime } from "../../lib/format";
import { SnapshotRefresh } from "./snapshot-bar";
import { useMinersSnapshot } from "./use-miners-snapshot";

type ModeCount = Exclude<SnapshotCount, "total">;

const count = (key: ModeCount, header: string): DataTableColumnDef<ModelSnapshot> => ({
  id: key,
  header,
  size: 104,
  accessorFn: (row) => row[key],
  // A count tinted in its status or power mode's colour, as in the design.
  cell: ({ row }) => (
    <Tag className="reporting-count" color={COLORS[key]}>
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
  count("offline", "Offline"),
  count("error", "Error"),
  count("sleep", "Sleep"),
  count("low", "Low"),
  count("normal", "Normal"),
  count("high", "High"),
  count("maintenance", "Maintenance"),
];

const noModels = (s: MinersSnapshot): boolean => s.models.length === 0;

/**
 * Miners per type by power mode, as of the latest snapshot: only types present in the fleet.
 * A Widget like the charts around it, with Refresh in its header and when the snapshot was
 * taken in Refresh's tooltip.
 */
export const PowerModeTable = ({ timezone }: { timezone: string }) => {
  const view = useMinersSnapshot();
  const taken =
    view.status === "ready" && typeof view.data.ts === "number"
      ? `Snapshot as of ${snapshotTime(view.data.ts, timezone)}`
      : undefined;
  return (
    <Widget
      title="Power Mode by Miner Type"
      className="reporting-power-modes"
      state={widgetState(view, noModels)}
      emptyMessage="No miners in the latest snapshot."
      headerAction={<SnapshotRefresh takenAt={taken} />}
    >
      {view.status === "ready" ? (
        <DataTable<ModelSnapshot>
          data={view.data.models}
          columns={COLUMNS}
          getRowId={(r) => r.id}
        />
      ) : null}
    </Widget>
  );
};
