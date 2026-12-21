import { usePeriod } from "@tetherto/mdk-react-adapter";
import { DoughnutChart, formatNumber, PeriodControl, UNITS } from "@tetherto/mdk-react-devkit";
import { useSearchParams } from "react-router";

import { Page } from "../../components/page";
import { SetMonthlyCost } from "../../components/set-monthly-cost";
import { Tiles } from "../../components/tiles";
import { TimeChart } from "../../components/time-chart";
import { Widget, widgetState } from "../../components/widget";
import { DONUT_MIN_SLICE_DEGREES } from "../../lib/chart-view";
import { useSiteInfo } from "../site/site-gate";
import type { CostSummary } from "./cost-summary-shape";
import { missingOf, withCostsMissing } from "./financials-shape";
import { useCostSummary } from "./use-financials";

// As in the design: each month's price and cost bars side by side, the pair about half the
// month's width, with room between months.
const PRODUCTION_PAIR_SHARE = 0.46;

const productionEmpty = (d: CostSummary): boolean => d.productionCost.empty;
const allInEmpty = (d: CostSummary): boolean => d.allInCost.empty;
const splitEmpty = (d: CostSummary): boolean =>
  d.split === null || d.split.slices.every((slice) => slice.value === 0);

export const CostSummaryPage = () => {
  const { site, sources } = useSiteInfo();
  const period = usePeriod(useSearchParams(), site.timezone, { preset: "12m" });
  const view = useCostSummary(period.query);
  const data = view.status === "ready" ? view.data : undefined;
  // No costs in the period: every card points to Cost Input. Costs for some months only:
  // the charts show those months, while the period's figures (the split and the tiles)
  // say costs are missing for some months, as on the balance pages.
  const periodMissing = missingOf(["costs"], sources, data?.report);
  const chartsMissing = periodMissing === "costsPartial" ? null : periodMissing;
  return (
    <Page
      title="Cost Summary"
      headerAction={<SetMonthlyCost />}
      actions={<PeriodControl state={period} timezone={site.timezone} />}
    >
      <Widget
        title="Production Cost / Price"
        state={widgetState(view, productionEmpty, chartsMissing)}
      >
        {data === undefined ? null : (
          <TimeChart
            height={400}
            showDataLabels
            categoryPercentage={PRODUCTION_PAIR_SHARE}
            {...data.productionCost}
          />
        )}
      </Widget>
      <div className="reporting-costs-row">
        {/* A card like its neighbours: the same title, loading, empty and not-wired states. */}
        <Widget
          title="Operations / Energy Cost"
          state={widgetState(view, splitEmpty, periodMissing)}
          notWiredSize="short"
        >
          {data?.split == null ? null : (
            <DoughnutChart
              data={data.split.slices}
              unit={UNITS.USD_PER_MWH}
              height={200}
              borderWidth={6}
              minSliceAngle={DONUT_MIN_SLICE_DEGREES}
              legendPosition="bottom"
              formatValue={formatNumber}
            />
          )}
        </Widget>
        {data === undefined ? (
          <div />
        ) : (
          <Tiles columns={1} tiles={withCostsMissing(data.tiles, periodMissing)} />
        )}
        <Widget title="Avg All-in Cost" state={widgetState(view, allInEmpty, chartsMissing)}>
          {data === undefined ? null : <TimeChart {...data.allInCost} />}
        </Widget>
      </div>
    </Page>
  );
};
