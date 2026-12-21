import { POWER_W_SCALES, scaleToUnit, Tag } from "@tetherto/mdk-react-devkit";

import type { SnapshotCounts } from "../../api/contract";
import { Widget, widgetState } from "../../components/widget";
import { COLORS } from "../../lib/colors";
import { formatNumber, formatScaled } from "../../lib/format";
import type { UnitPowerSummaries, UnitPowerSummary } from "./miners-shape";
import { MODE_COUNTS } from "./miners-shape";
import { useUnitPowerSummaries } from "./use-miners-snapshot";

/** One count per status and power mode, tinted as in the Power Mode table, named on hover and to
 * screen readers (a `Tag` is a plain span, so its label needs `role="img"` to be read). */
const ModeCounts = ({ counts }: { counts: SnapshotCounts }) => (
  <div className="reporting-unit-power__counts">
    {MODE_COUNTS.map(({ key, label }) => {
      const value = formatNumber(counts[key], 0);
      return (
        <Tag
          key={key}
          className="reporting-unit-power__count"
          color={COLORS[key]}
          title={`${label}: ${value}`}
          role="img"
          aria-label={`${label}: ${value}`}
        >
          {value}
        </Tag>
      );
    })}
  </div>
);

/** "65 Miners • 421.36 kW", as MOS writes it. */
const minersAndPower = (counts: SnapshotCounts): string => {
  const miners = `${formatNumber(counts.total, 0)} ${counts.total === 1 ? "Miner" : "Miners"}`;
  return `${miners} • ${formatScaled(scaleToUnit(counts.powerW, POWER_W_SCALES))}`;
};

const UnitCard = ({ unit }: { unit: UnitPowerSummary }) => (
  <div className="reporting-unit-power__unit">
    <div className="reporting-unit-power__head">
      <span className="reporting-unit-power__name">{unit.name}</span>
      <span className="reporting-unit-power__meta">
        {unit.counts === null ? "No miners sampled" : minersAndPower(unit.counts)}
      </span>
    </div>
    {unit.counts === null ? null : <ModeCounts counts={unit.counts} />}
  </div>
);

const noUnits = (s: UnitPowerSummaries): boolean => s.units.length === 0;

/** Each mining unit's miners by status and power mode, and its power, as of the latest snapshot. */
export const MiningUnitPowerSummary = () => {
  const view = useUnitPowerSummaries();
  return (
    <Widget
      title="Mining Unit Power Summary"
      state={widgetState(view, noUnits)}
      emptyMessage="No mining units configured."
    >
      {view.status === "ready" ? (
        <div className="reporting-unit-power">
          {view.data.units.map((u) => (
            <UnitCard key={u.id} unit={u} />
          ))}
        </div>
      ) : null}
    </Widget>
  );
};
