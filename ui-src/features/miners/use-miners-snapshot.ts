import type { QueryView, RefreshAction } from "@tetherto/mdk-react-adapter";
import { useMappedView, useMdkApp, useRefreshAction } from "@tetherto/mdk-react-adapter";
import { useCallback } from "react";

import type { MinerStatus, MinersSnapshot, OperationsReport, RangeQuery } from "../../api/contract";
import { minersSnapshotSchema } from "../../api/contract";
import { API_ROUTES } from "../../api/routes";
import type { ChartView } from "../../lib/chart-view";
import { QUERY_ROOT, UNREACHABLE_HINT, useParsedQuery } from "../../lib/use-parsed-query";
import { statusTrend } from "../operations/operations-shape";
import { useOperations } from "../operations/use-operations";
import type { MinerSlices, MinersTab, UnitPowerSummaries } from "./miners-shape";
import { MINERS_TAB_SPECS, toMinerSlices, toUnitPowerSummaries } from "./miners-shape";

/** The latest fleet snapshot. */
export const useMinersSnapshot = (): QueryView<MinersSnapshot> => {
  const { apiUrl } = useMdkApp();
  return useParsedQuery(apiUrl(API_ROUTES.MINERS), minersSnapshotSchema);
};

/** The latest fleet snapshot as doughnut slices per miner type, for a Miners tab. */
export const useMinerSlices = (tab: MinersTab): QueryView<MinerSlices> =>
  useMappedView(
    useMinersSnapshot(),
    useCallback((s: MinersSnapshot) => toMinerSlices(s, MINERS_TAB_SPECS[tab].count), [tab]),
  );

/** Each mining unit's miners by power mode and its power, as of the latest snapshot. */
export const useUnitPowerSummaries = (): QueryView<UnitPowerSummaries> =>
  useMappedView(useMinersSnapshot(), toUnitPowerSummaries);

/** Miners per status over the period, stacked, for the statuses a Miners tab shows. */
export const useMinerStatusTrend = (
  query: RangeQuery,
  statuses: readonly MinerStatus[],
): QueryView<ChartView> =>
  useMappedView(
    useOperations(query),
    useCallback((r: OperationsReport) => statusTrend(r, statuses), [statuses]),
  );

export type SnapshotRefresh = RefreshAction;

/**
 * Refresh: sample the site now (`?refresh=true`), put the fresh snapshot into its query, then
 * reload every other report the app shows. MDK's `useRefreshAction`.
 */
export const useSnapshotRefresh = (): SnapshotRefresh => {
  const { apiUrl } = useMdkApp();
  const url = apiUrl(API_ROUTES.MINERS);
  return useRefreshAction({
    url: `${url}?refresh=true`,
    parse: (body) => minersSnapshotSchema.parse(body),
    queryKey: [QUERY_ROOT, url],
    invalidate: [QUERY_ROOT],
    unreachableHint: UNREACHABLE_HINT,
  });
};
