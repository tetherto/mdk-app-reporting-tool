/** One series of a TimeChart, already scaled to the chart's unit. */
export type ChartSeries = {
  label: string;
  values: Array<number | null>;
  color: string;
  /** Line series draw over the bars, e.g. a nominal value. */
  type?: "bar" | "line";
  /** Bars with the same stack id stack; others sit side by side. */
  stack?: string;
  dashed?: boolean;
  /** Plotted against the right axis, in the chart's `rightUnit`. */
  axis?: "right";
};

/**
 * One chart: x labels, its unit, and the series. `rightUnit` is the unit of the
 * series on the right axis, if any. `empty` when there is nothing to plot.
 */
export type ChartView = {
  labels: string[];
  /** The left axis's unit; left out for a plain count (miners), which has none. */
  unit?: string;
  /** What a value is counted in, in the tooltip ("12 miners"), when the axis shows another unit or none. */
  valueUnit?: string;
  rightUnit?: string;
  series: ChartSeries[];
  empty: boolean;
};

/**
 * The narrowest a donut draws a non-zero slice, in degrees (`DoughnutChart`'s
 * `minSliceAngle`), so a small share (fees at 0.5% of revenue, a type with a
 * few miners) stays visible. The legend and tooltip keep the true values.
 */
export const DONUT_MIN_SLICE_DEGREES = 10;
