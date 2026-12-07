import { EmptyState } from "@tetherto/mdk-react-devkit";
import type { ReactNode } from "react";

/**
 * How much room a notice has: `block` fills a chart or a panel (the icon over
 * the message, the action under it), `inline` sits in a tile under its name (a
 * small icon beside the message, the action under them).
 */
export const NOTICE_SIZES = ["block", "inline"] as const;
export type NoticeSize = (typeof NOTICE_SIZES)[number];

type NoticeProps = {
  /** Defaults to MDK's no-data icon; a source that isn't wired passes a plug. */
  icon?: ReactNode;
  message: ReactNode;
  /** What to do about it, e.g. a link to where a source is wired. */
  action?: ReactNode;
  size?: NoticeSize;
};

/**
 * The app's one empty or "not available" state: MDK's EmptyState, with the app's
 * defaults (the simple icon, and room for a chart when it stands in for one).
 */
export const Notice = ({ icon, message, action, size = "block" }: NoticeProps) => (
  <EmptyState
    className={size === "inline" ? "reporting-notice reporting-notice--inline" : "reporting-notice"}
    image={icon ?? "simple"}
    size={size === "inline" ? "sm" : "md"}
    layout={size}
    description={message}
    action={action}
  />
);
