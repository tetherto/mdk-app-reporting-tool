// Chart colours, all from MDK: its chart colours (CHART_COLORS) and, for the
// miner statuses, its status chart colours (MINER_STATUS_CHART_COLORS).
// Each name is a series kind, and a kind keeps its colour wherever it is drawn,
// except where the design gives a chart its own (Hash Balance's site revenue
// chart: see hashRevenue). Within one chart every series has its own colour
// (features/chart-colors.test.ts). Actual against nominal is metallic blue
// against dashed red.
import { CHART_COLORS, MINER_STATUS_CHART_COLORS } from "@tetherto/mdk-react-devkit";

/** The palette every chart takes its colours from, in the order a breakdown uses them. */
export const PALETTE = [
  CHART_COLORS.blue,
  CHART_COLORS.green,
  CHART_COLORS.purple,
  CHART_COLORS.orange,
  CHART_COLORS.red,
  CHART_COLORS.yellow,
  CHART_COLORS.SKY_BLUE,
  CHART_COLORS.VIOLET,
  CHART_COLORS.LIGHT_BLUE,
  CHART_COLORS.grey,
] as const;

export const COLORS = {
  actual: CHART_COLORS.METALLIC_BLUE,
  nominal: CHART_COLORS.red,
  // Miner statuses, as MDK's chart colours name them (mining, sleeping).
  online: MINER_STATUS_CHART_COLORS.mining,
  error: MINER_STATUS_CHART_COLORS.error,
  offline: MINER_STATUS_CHART_COLORS.offline,
  sleep: MINER_STATUS_CHART_COLORS.sleeping,
  maintenance: MINER_STATUS_CHART_COLORS.maintenance,
  // Power modes.
  low: CHART_COLORS.yellow,
  normal: CHART_COLORS.green,
  high: CHART_COLORS.SKY_BLUE,
  // Money series, the same on every Financials page.
  // As the design draws them: revenue green, cost purple (production cost
  // green beside the orange BTC price), the network's hashprice blue.
  revenue: CHART_COLORS.green,
  cost: CHART_COLORS.purple,
  productionCost: CHART_COLORS.green,
  network: CHART_COLORS.blue,
  // Hash Balance's site revenue chart, in its own design: the site's hash
  // revenue red and hashprice purple, where the cost chart beside it draws the
  // same figures as revenue green and network blue.
  hashRevenue: CHART_COLORS.red,
  hashprice: CHART_COLORS.purple,
  // Hash Balance's Cost / Revenue / Network Hashprice chart, in its design:
  // hash cost blue, the site's hash revenue red, the network's hashprice green.
  hashCost: CHART_COLORS.blue,
  networkHashprice: CHART_COLORS.green,
  // Energy Balance's charts, in their design: Site Energy Revenue red, and on
  // Site Revenue vs Cost the all-in cost orange beside revenue green.
  energyRevenue: CHART_COLORS.red,
  allInCost: CHART_COLORS.orange,
  subsidy: CHART_COLORS.VIOLET,
  fees: CHART_COLORS.SKY_BLUE,
  feePercent: CHART_COLORS.red,
  feeRate: CHART_COLORS.purple,
  price: CHART_COLORS.orange,
  // Cost Summary's operations / energy split.
  energyCost: CHART_COLORS.SKY_BLUE,
  operationsCost: CHART_COLORS.VIOLET,
} as const;

/** A stable colour for the i-th series of a breakdown, round the palette. */
export const seriesColor = (i: number): string => PALETTE[i % PALETTE.length] ?? CHART_COLORS.blue;
