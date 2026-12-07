// One unit per metric across every page, scaled by magnitude with MDK's unit
// scales (pickUnitScale / scaleToUnit): a chart picks its unit from its largest
// value so all of its points share one. Numbers, units and bitcoin amounts are
// written by MDK's formatters, with MDK's FALLBACK for a missing value.
import type { BitcoinUnit, ScaledValue } from "@tetherto/mdk-react-devkit";
import {
  DATE_TIME_FORMAT,
  FALLBACK,
  formatBitcoin as mdkFormatBitcoin,
  formatChartDate,
  formatNumber as mdkFormatNumber,
  formatValueUnit,
  UNITS,
} from "@tetherto/mdk-react-devkit";

import type { Granularity } from "../api/contract";

export const ENERGY_UNIT = UNITS.ENERGY_MWH;

const digitsOf = (digits: number): Intl.NumberFormatOptions => ({
  maximumFractionDigits: digits,
  minimumFractionDigits: 0,
});

export const formatNumber = (v: number | null | undefined, digits = 2): string =>
  mdkFormatNumber(v, digitsOf(digits), FALLBACK);

export const formatScaled = (s: ScaledValue, digits = 2): string =>
  formatValueUnit(s.value, s.unit, digitsOf(digits), FALLBACK);

/** The date-fns template a bucket of each granularity is labelled with, ISO-style. */
const BUCKET_TEMPLATES: Record<Granularity, string> = {
  hour: "yyyy-MM-dd HH:mm",
  day: "yyyy-MM-dd",
  week: "yyyy-MM-dd",
  month: "yyyy-MM",
};

/**
 * A bucket's label in the site's timezone, by MDK's `formatChartDate`: `2026-11-20` for a
 * day or week, `2026-11-20 14:00` for an hour, `2026-11` for a month.
 */
export const bucketLabel = (ts: number, granularity: Granularity, timezone: string): string =>
  formatChartDate(ts, true, BUCKET_TEMPLATES[granularity], FALLBACK, timezone);

/**
 * When a snapshot was taken, in the site's timezone, as MDK's DATE_TIME_FORMAT writes it:
 * `01-12-2026 20:07`. The Data Update Feed banner and Refresh's tooltip use it.
 */
export const snapshotTime = (ts: number, timezone: string): string =>
  formatChartDate(ts, true, DATE_TIME_FORMAT, FALLBACK, timezone);

/** Thousands of dollars per bitcoin, for the price axis; MDK's UNITS has only `$/BTC`. */
export const KUSD_PER_BTC = "$k/BTC";

/** A BTC amount in `unit` (BTC, or whole sats), written with its unit. */
export const formatBitcoin = (btc: number | null | undefined, unit: BitcoinUnit): string =>
  mdkFormatBitcoin(btc, unit, FALLBACK);

/** A value with a unit, e.g. `formatWith(57.2, "$/MWh")`. */
export const formatWith = (v: number | null | undefined, unit: string, digits = 2): string =>
  formatValueUnit(v, unit, digitsOf(digits), FALLBACK);

/** A USD amount, the dollar sign first: `$1,234`. */
export const formatUsd = (v: number | null | undefined, digits = 0): string =>
  formatWith(v, "$", digits);
