import type { QueryView } from "@tetherto/mdk-react-adapter";
import { usePeriod } from "@tetherto/mdk-react-adapter";
import {
  DoughnutChart,
  ErrorCard,
  Loader,
  PeriodControl,
  SegmentedControl,
  Typography,
} from "@tetherto/mdk-react-devkit";
import { useState } from "react";
import { useSearchParams } from "react-router";

import { MINER_STATUSES } from "../../api/contract";
import { Notice } from "../../components/notice";
import { Page } from "../../components/page";
import { TimeChart } from "../../components/time-chart";
import { Widget, widgetState } from "../../components/widget";
import type { ChartView } from "../../lib/chart-view";
import { DONUT_MIN_SLICE_DEGREES } from "../../lib/chart-view";
import { formatNumber } from "../../lib/format";
import { useSiteInfo } from "../site/site-gate";
import type { MinerSlices, MinersTab } from "./miners-shape";
import { MINERS_TAB_SPECS, MINERS_TABS } from "./miners-shape";
import { SnapshotBar } from "./snapshot-bar";
import { useMinerSlices, useMinerStatusTrend } from "./use-miners-snapshot";

const formatCount = (v: number): string => formatNumber(v, 0);
const chartEmpty = (c: ChartView): boolean => c.empty;

const snapshotMessage = (takenAt: string | null): string =>
  takenAt === null
    ? "No snapshot yet. Refresh to load it."
    : `Miner counts as of ${takenAt}. Refresh to load the latest snapshot.`;

export const MinersPage = () => {
  const tz = useSiteInfo().site.timezone;
  const period = usePeriod(useSearchParams(), tz, { preset: "30d" });
  const [tab, setTab] = useState<MinersTab>("all");
  const spec = MINERS_TAB_SPECS[tab];
  const slicesView = useMinerSlices(tab);
  const statuses = spec.statuses ?? MINER_STATUSES;
  const statusView = useMinerStatusTrend(period.query, statuses);
  const ts = slicesView.status === "ready" ? slicesView.data.ts : undefined;

  return (
    <Page title="Miners" actions={<PeriodControl state={period} timezone={tz} />}>
      <SnapshotBar ts={ts} timezone={tz} title="Snapshot data" message={snapshotMessage} />
      <div className="reporting-panel">
        <div className="reporting-panel__tabs" role="group" aria-label="Miners shown">
          <SegmentedControl
            className="reporting-miners-tabs"
            options={MINERS_TABS.map((t) => ({
              value: t,
              label: MINERS_TAB_SPECS[t].label,
            }))}
            value={tab}
            onChange={setTab}
            itemAriaLabel={(label) => `Show ${label}`}
          />
        </div>
        {/* Keyed by tab: the doughnut keeps the slices its legend hid while the types stay the
            same, so a type hidden on one tab would start hidden on the next. Workaround until
            DoughnutChart's `resetKey` (tetherto/mdk-prv#1159); see docs/mdk-friction.md. */}
        <MinerTypes key={tab} view={slicesView} total={spec.total} none={spec.none} />
      </div>
      <Widget title="Miner Status" state={widgetState(statusView, chartEmpty)}>
        {statusView.status === "ready" ? (
          <TimeChart stacked formatValue={formatCount} {...statusView.data} />
        ) : null}
      </Widget>
    </Page>
  );
};

const ALL_HIDDEN = "Every miner type is hidden. Pick one in the legend to show it.";

/** The snapshot's miners per type: the total, each type's share, and the doughnut. */
const MinerTypes = ({
  view,
  total,
  none,
}: {
  view: QueryView<MinerSlices>;
  total: string;
  none: string;
}) => {
  if (view.status === "loading") return <Loader />;
  if (view.status === "error") return <ErrorCard title="Could not load" error={view.message} />;
  const slices = view.data;
  if (slices.empty) return <Notice message="No miners in the latest snapshot." />;
  // No count of 0 over the notice: the notice says it.
  if (slices.total === 0) return <Notice message={none} />;
  return (
    <div className="reporting-types">
      <div className="reporting-types__total">
        <Typography variant="caption" color="muted">
          {total}
        </Typography>
        <span className="reporting-types__count">{formatCount(slices.total)}</span>
      </div>
      {/* As on Revenue Summary, so a type with a few miners still shows. */}
      <DoughnutChart
        data={slices.slices}
        borderWidth={1}
        minSliceAngle={DONUT_MIN_SLICE_DEGREES}
        legendPosition="left"
        formatValue={formatCount}
        allHiddenMessage={ALL_HIDDEN}
      />
    </div>
  );
};
