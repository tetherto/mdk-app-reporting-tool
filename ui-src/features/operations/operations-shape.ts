// What the operations charts render, shaped from the report: pure functions,
// run once per response by the feature hooks.
import { scaleSeriesToUnit } from "@tetherto/mdk-react-devkit";

import type { MinerStatus, OperationsReport, ReportRange } from "../../api/contract";
import { MINER_STATUSES } from "../../api/contract";
import type { ChartSeries, ChartView } from "../../lib/chart-view";
import { COLORS, seriesColor } from "../../lib/colors";
import { bucketLabel } from "../../lib/format";
import type { Metric } from "../../lib/metrics";

/** Filter value meaning every miner type or every mining unit. */
export const ALL = "all";

/** Each bucket's label in the site's timezone. */
export const bucketLabels = (report: {
  range: ReportRange;
  buckets: Array<{ ts: number }>;
}): string[] =>
  report.buckets.map((b) => bucketLabel(b.ts, report.range.granularity, report.range.timezone));

type TrendOptions = {
  model?: string;
  title?: string;
  withNominal?: boolean;
  /** The metric's own line in the legend; `title` by default. The nominal line is "Nominal <title>". */
  actualLabel?: string;
};

/**
 * A metric and its nominal value over the period, for the site or one miner type. The nominal
 * line is drawn when the metric has one (`nominalLine`), unless `withNominal` says otherwise.
 */
export function metricTrend(
  report: OperationsReport,
  metric: Metric,
  options: TrendOptions = {},
): ChartView {
  const model = options.model ?? ALL;
  const title = options.title ?? metric.label;
  const withNominal = options.withNominal ?? metric.nominalLine;

  const actual = report.buckets.map((b) =>
    model === ALL ? metric.cut(b).site : (metric.cut(b).byModel[model] ?? null),
  );
  const nominal = report.buckets.map((b) => {
    if (model === ALL) return metric.nominal(b.nominal);
    const figures = b.nominal.byModel[model];
    return figures === undefined ? null : metric.nominal(figures);
  });
  // One unit for both lines, picked from the larger of them.
  const scaled = scaleSeriesToUnit(withNominal ? [...actual, ...nominal] : actual, metric.scales);
  const unit = scaled.unit;

  const series: ChartSeries[] = [
    {
      label: options.actualLabel ?? title,
      values: scaled.values.slice(0, actual.length),
      color: COLORS.actual,
      type: "line",
    },
  ];
  if (withNominal)
    series.push({
      label: `Nominal ${title}`,
      values: scaled.values.slice(actual.length),
      color: COLORS.nominal,
      type: "line",
      dashed: true,
    });
  return {
    labels: bucketLabels(report),
    unit,
    series,
    empty: report.buckets.length === 0,
  };
}

/** The metric's period average per miner type or per mining unit (`only` keeps one unit). */
export function metricBreakdown(
  report: OperationsReport,
  metric: Metric,
  by: "model" | "unit",
  only: string = ALL,
): ChartView {
  const items =
    by === "model"
      ? report.models.map((m) => ({ id: m.id, label: m.displayName }))
      : report.units
          .filter((u) => only === ALL || u.id === only)
          .map((u) => ({ id: u.id, label: u.name }));
  const cut = report.summary === null ? null : metric.cut(report.summary);
  const values = items.map((i) => {
    if (cut === null) return null;
    return (by === "model" ? cut.byModel[i.id] : cut.byUnit[i.id]) ?? null;
  });
  const { unit, values: scaledValues } = scaleSeriesToUnit(values, metric.scales);
  return {
    labels: items.map((i) => i.label),
    unit,
    series: [
      {
        label: metric.label,
        values: scaledValues,
        color: seriesColor(0),
      },
    ],
    empty: report.summary === null,
  };
}

/** The metric's site average and nominal value over the whole period. */
export type MetricSummary = { actual: number | null; nominal: number | null };

/** The metric over the whole period, for the site or one miner type; null with no samples. */
export function metricSummary(
  report: OperationsReport,
  metric: Metric,
  model: string = ALL,
): MetricSummary | null {
  const s = report.summary;
  if (s === null) return null;
  if (model === ALL) return { actual: metric.cut(s).site, nominal: metric.nominal(s.nominal) };
  const nominal = s.nominal.byModel[model];
  return {
    actual: metric.cut(s).byModel[model] ?? null,
    nominal: nominal === undefined ? null : metric.nominal(nominal),
  };
}

export const STATUS_LABELS: Record<MinerStatus, string> = {
  online: "Online",
  error: "Error",
  offline: "Offline",
  sleep: "Sleep",
  maintenance: "Maintenance",
};

/** Average miners in each status per bucket, stacked. `only` limits the series (Miners page tabs). */
export const statusTrend = (
  report: OperationsReport,
  only: readonly MinerStatus[] = MINER_STATUSES,
): ChartView => ({
  labels: bucketLabels(report),
  // No unit over the axis; the tooltip still counts miners.
  valueUnit: "miners",
  series: only.map((s) => ({
    label: STATUS_LABELS[s],
    values: report.buckets.map((b) => b.status[s]),
    color: COLORS[s],
    stack: "status",
  })),
  empty: report.buckets.length === 0,
});
