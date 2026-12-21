import { Button, CoreAlert, LiveIcon, Typography } from "@tetherto/mdk-react-devkit";

import { snapshotTime } from "../../lib/format";
import { useSnapshotRefresh } from "./use-miners-snapshot";

type SnapshotBarProps = {
  ts: number | null | undefined;
  timezone: string;
  /** The banner's title; the Data Update Feed by default. */
  title?: string;
  /** What it says, from when the shown data was taken (null before the first sample). */
  message?: (takenAt: string | null) => string;
};

const feedMessage = (takenAt: string | null): string =>
  takenAt === null
    ? "No data yet, please click in Refresh to load it."
    : `Last data updated at ${takenAt}, please click in Refresh to update the data.`;

/**
 * The Data Update Feed banner, on MDK's accent CoreAlert with its LiveIcon: when the shown data
 * was taken, and Refresh to sample the site now. Part of the page, so announced politely.
 */
export const SnapshotBar = ({
  ts,
  timezone,
  title = "Data Update Feed",
  message: describeTaken = feedMessage,
}: SnapshotBarProps) => {
  const { refresh, refreshing, error } = useSnapshotRefresh();
  const message = describeTaken(typeof ts === "number" ? snapshotTime(ts, timezone) : null);
  return (
    <CoreAlert
      className="reporting-snapshot"
      type="accent"
      role="status"
      showIcon
      icon={<LiveIcon />}
      iconSize={26}
      title={title}
      description={
        <>
          {message}
          {error === null ? null : (
            <Typography variant="secondary" size="xs" color="error">
              Refresh failed: {error}
            </Typography>
          )}
        </>
      }
      action={
        <Button variant="secondary" onClick={refresh} loading={refreshing}>
          Refresh
        </Button>
      }
    />
  );
};
