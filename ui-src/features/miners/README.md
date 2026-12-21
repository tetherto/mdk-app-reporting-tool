# Miners

The fleet as of the latest sample: miners per type by status and by power mode, and the status trend over a period.

- [use-miners-snapshot.ts](use-miners-snapshot.ts): `useMinersSnapshot` on the `/miners` route, `useSnapshotRefresh` (MDK's `useRefreshAction` on `?refresh=true`: samples the site now, then reloads every report), `useMinerSlices` and `useMinerStatusTrend`.
- [miners-shape.ts](miners-shape.ts): the All / Offline / Maintenance tabs and their doughnut slices per miner type.
- [miners-page.tsx](miners-page.tsx): the Miners page.
- [power-mode-table.tsx](power-mode-table.tsx): miners per type by power mode, shown on the Energy page.
- [unit-power-summary.tsx](unit-power-summary.tsx): the Mining Unit Power Summary, a card per mining unit with its miners, power and counts by status and power mode (`useUnitPowerSummaries`), shown on the Energy page under the Power Mode table.
- [snapshot-bar.tsx](snapshot-bar.tsx): `SnapshotBar`, the Data Update Feed banner on MDK's `CoreAlert` and `LiveIcon` (when the data was taken, and Refresh); its `title` and `message` make the Energy page's Snapshot data banner above Power Mode by Miner Type.

**Reuse:** `SnapshotBar` with `useSnapshotRefresh` is the pattern for any figure that is a point-in-time sample rather than a period report.
