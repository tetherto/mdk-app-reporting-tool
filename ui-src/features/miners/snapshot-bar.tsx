import { Button, CoreAlert, LiveIcon, Typography } from "@tetherto/mdk-react-devkit";

import { snapshotTime } from "../../lib/format";
import { useSnapshotRefresh } from "./use-miners-snapshot";

type SnapshotBarProps = {
  ts: number | null | undefined;
  timezone: string;
};

/**
 * Refresh, to sample the site now, and why the last refresh failed, if it did. `takenAt` says when
 * the shown snapshot was taken, as the button's tooltip.
 */
export const SnapshotRefresh = ({ takenAt }: { takenAt?: string }) => {
  const { refresh, refreshing, error } = useSnapshotRefresh();
  return (
    <div className="reporting-snapshot-refresh">
      {error === null ? null : (
        <Typography variant="secondary" size="xs" color="error">
          Refresh failed: {error}
        </Typography>
      )}
      <Button variant="secondary" size="sm" onClick={refresh} loading={refreshing} title={takenAt}>
        Refresh
      </Button>
    </div>
  );
};

/**
 * The Data Update Feed banner, on MDK's accent CoreAlert with its LiveIcon: when the shown data
 * was taken, and Refresh to sample the site now. Part of the page, so announced politely.
 */
export const SnapshotBar = ({ ts, timezone }: SnapshotBarProps) => {
  const { refresh, refreshing, error } = useSnapshotRefresh();
  const message =
    typeof ts === "number"
      ? `Last data updated at ${snapshotTime(ts, timezone)}, please click in Refresh to update the data.`
      : "No data yet, please click in Refresh to load it.";
  return (
    <CoreAlert
      className="reporting-snapshot"
      type="accent"
      role="status"
      showIcon
      icon={<LiveIcon />}
      iconSize={26}
      title="Data Update Feed"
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
        <Button variant="tertiary" onClick={refresh} loading={refreshing}>
          Refresh
        </Button>
      }
    />
  );
};
