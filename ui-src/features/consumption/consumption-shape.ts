import type { CsvColumn } from "@tetherto/mdk-ui-foundation";
import { toCsvColumns } from "@tetherto/mdk-ui-foundation";

import type { ConsumptionReport } from "../../api/contract";
import type { ChartSeries, ChartView } from "../../lib/chart-view";
import { COLORS, seriesColor } from "../../lib/colors";
import { ENERGY_UNIT } from "../../lib/format";
import { bucketLabels } from "../operations/operations-shape";

/** One table row: the period, the site meter total and MWh per meter id. */
export type ConsumptionRow = {
  ts: number;
  period: string;
  site: number | null;
  byMeter: Record<string, number | null>;
};

/** Energy per meter: the stacked chart, the table rows behind it, and the report (for the CSV). */
export type ConsumptionTable = {
  chart: ChartView;
  rows: ConsumptionRow[];
  report: ConsumptionReport;
};

export function toConsumptionTable(report: ConsumptionReport): ConsumptionTable {
  const labels = bucketLabels(report);
  const series: ChartSeries[] = report.meters.map((m, i) => ({
    label: m.label,
    values: report.buckets.map((b) => b.byMeter[m.id] ?? null),
    color: seriesColor(i),
    stack: "meters",
  }));
  if (report.siteMeter !== null)
    series.push({
      label: report.siteMeter.label,
      values: report.buckets.map((b) => b.siteMeterMWh),
      color: COLORS.nominal,
      stack: "site",
    });
  return {
    report,
    rows: report.buckets.map((b, i) => ({
      ts: b.ts,
      period: labels[i] ?? "",
      site: b.siteMeterMWh,
      byMeter: b.byMeter,
    })),
    chart: { labels, unit: ENERGY_UNIT, series, empty: report.buckets.length === 0 },
  };
}

/**
 * CSV of the current view, by MDK's `toCsvColumns`: Period (ISO), the site meter total (when
 * one is configured), one column per meter, in MWh. A column per meter, not per label, so two
 * meters with the same label keep their own values.
 */
export function toConsumptionCsv(table: ConsumptionTable): string {
  const { report, rows } = table;
  const columns: Array<CsvColumn<ConsumptionRow>> = [
    { header: "Period", value: (r) => new Date(r.ts).toISOString() },
    ...(report.siteMeter === null
      ? []
      : [
          {
            header: `${report.siteMeter.label} (MWh)`,
            value: (r: ConsumptionRow) => r.site ?? undefined,
          },
        ]),
    ...report.meters.map((m) => ({
      header: `${m.label} (MWh)`,
      value: (r: ConsumptionRow) => r.byMeter[m.id] ?? undefined,
    })),
  ];
  return toCsvColumns(columns, rows);
}
