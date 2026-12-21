import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

import { SnapshotBar } from "./snapshot-bar";
import type { SnapshotRefresh } from "./use-miners-snapshot";

// The refresh hook needs the dashboard's query client and app context; the
// banner only reads its result.
const refresh: SnapshotRefresh = { refresh: () => {}, refreshing: false, error: null };
vi.mock("./use-miners-snapshot", () => ({ useSnapshotRefresh: () => refresh }));

const render = (): string =>
  renderToStaticMarkup(<SnapshotBar ts={Date.UTC(2026, 9, 22, 23, 5)} timezone="UTC" />);

describe("SnapshotBar", () => {
  // A banner that is part of the page is announced politely, not as an alert on
  // every visit.
  it("is a status, not an alert", () => {
    const html = render();
    expect(html).toContain('role="status"');
    expect(html).not.toContain('role="alert"');
  });

  it("says when the data was taken, in the site's timezone", () => {
    expect(render()).toContain(
      "Last data updated at 22-10-2026 23:05, please click in Refresh to update the data.",
    );
    expect(
      renderToStaticMarkup(<SnapshotBar ts={Date.UTC(2026, 9, 22, 23, 5)} timezone="Asia/Tokyo" />),
    ).toContain("Last data updated at 23-10-2026 08:05");
  });

  it("takes its title and message from the figure it stands for", () => {
    const html = renderToStaticMarkup(
      <SnapshotBar
        ts={Date.UTC(2026, 9, 22, 23, 5)}
        timezone="UTC"
        title="Snapshot data"
        message={(at) => `Miner power modes as of ${at ?? "never"}.`}
      />,
    );
    expect(html).toContain("Snapshot data");
    expect(html).toContain("Miner power modes as of 22-10-2026 23:05.");
    expect(html).not.toContain("Data Update Feed");
  });

  it("asks for a first refresh when there is no data yet", () => {
    expect(renderToStaticMarkup(<SnapshotBar ts={null} timezone="UTC" />)).toContain(
      "No data yet, please click in Refresh to load it.",
    );
  });
});
