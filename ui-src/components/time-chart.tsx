import type { BarChartLine, BarChartSeries } from "@tetherto/mdk-react-devkit";
import { BarChart, buildBarChartData, buildBarChartOptions } from "@tetherto/mdk-react-devkit";
import { useMemo } from "react";

import type { ChartSeries, ChartView } from "../lib/chart-view";
import { formatNumber } from "../lib/format";

type TimeChartProps = Pick<ChartView, "labels" | "series" | "unit" | "valueUnit" | "rightUnit"> & {
  stacked?: boolean;
  height?: number;
  formatValue?: (v: number) => string;
  /** Value labels on the bars where they fit, never for a zero (MDK's `showDataLabels="auto"`). */
  showDataLabels?: boolean;
  /**
   * The share of each bucket its bars take together (Chart.js `categoryPercentage`), so a pair
   * of bars stays side by side with room between buckets; MDK's default (0.9) otherwise.
   */
  categoryPercentage?: number;
};

/**
 * `lib/format`'s formatNumber with its default digits. Chart.js passes a tick's index as the
 * second argument, so the formatter must take the value alone.
 */
const formatChartValue = (v: number): string => formatNumber(v);

// Minimum gap between date labels: on a long range they'd pack edge to edge.
const LABEL_GAP_PX = 24;

const axisOf = (s: ChartSeries): { yAxisID?: string } =>
  s.axis === "right" ? { yAxisID: "y1" } : {};

const toBar = (s: ChartSeries): BarChartSeries => ({
  label: s.label,
  values: s.values,
  color: s.color,
  stack: s.stack,
  ...axisOf(s),
});

// Straight segments with no dots, and a gap where a period has no value, so a
// missing period doesn't read as continuous.
const toLine = (s: ChartSeries): BarChartLine => ({
  label: s.label,
  values: s.values,
  color: s.color,
  dashed: s.dashed === true,
  tension: 0,
  pointRadius: 0,
  spanGaps: false,
  ...axisOf(s),
});

/** The chart's datasets, by MDK's buildBarChartData, with its draw order. */
const timeChartData = (
  labels: string[],
  series: readonly ChartSeries[],
  categoryPercentage?: number,
) =>
  buildBarChartData({
    ...(categoryPercentage === undefined ? {} : { categoryPercentage }),
    labels,
    series: series.filter((s) => s.type !== "line").map(toBar),
    lines: series.filter((s) => s.type === "line").map(toLine),
  });

/**
 * Bars and lines over period buckets, on MDK's bar chart: one unit per axis, a
 * right axis when a series asks for it, each axis's unit level above the plot.
 */
export const TimeChart = ({
  labels,
  series,
  unit,
  valueUnit = unit,
  rightUnit,
  stacked,
  height = 280,
  formatValue = formatChartValue,
  showDataLabels,
  categoryPercentage,
}: TimeChartProps) => {
  const hasRight = series.some((s) => s.axis === "right");
  const data = useMemo(
    () => timeChartData(labels, series, categoryPercentage),
    [labels, series, categoryPercentage],
  );
  // The tooltip: the bucket, then each value as its axis's ticks write it, with its unit.
  const options = useMemo(
    () =>
      buildBarChartOptions({
        yTicksFormatter: formatValue,
        yRightTicksFormatter: hasRight ? formatChartValue : null,
        categoryTicksPadding: LABEL_GAP_PX,
        yUnit: unit,
        yRightUnit: hasRight ? rightUnit : undefined,
        yUnitPlacement: "top",
        tooltip: { showTitle: true },
        tooltipUnits: { y: valueUnit, y1: rightUnit },
      }),
    [hasRight, formatValue, unit, valueUnit, rightUnit],
  );
  return (
    <div className="reporting-time-chart">
      <BarChart
        data={data}
        options={options}
        height={height}
        isStacked={stacked}
        showDataLabels={showDataLabels === true ? "auto" : false}
        formatDataLabel={formatValue}
        legendPosition="bottom"
      />
    </div>
  );
};
