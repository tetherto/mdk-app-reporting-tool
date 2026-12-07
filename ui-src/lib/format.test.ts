import { describe, expect, it } from "vitest";

import { bucketLabel, snapshotTime } from "./format";

describe("bucketLabel", () => {
  // 2026-11-20 23:30 UTC: already the 21st in Tokyo.
  const ts = Date.UTC(2026, 10, 20, 23, 30);

  it("writes a day or a week as YYYY-MM-DD", () => {
    expect(bucketLabel(ts, "day", "UTC")).toBe("2026-11-20");
    expect(bucketLabel(ts, "week", "UTC")).toBe("2026-11-20");
  });

  it("writes an hour as YYYY-MM-DD HH:mm, on a 24-hour clock", () => {
    expect(bucketLabel(ts, "hour", "UTC")).toBe("2026-11-20 23:30");
    expect(bucketLabel(Date.UTC(2026, 10, 20, 0), "hour", "UTC")).toBe("2026-11-20 00:00");
  });

  it("writes a month as YYYY-MM", () => {
    expect(bucketLabel(ts, "month", "UTC")).toBe("2026-11");
  });

  it("dates the bucket in the site's timezone", () => {
    expect(bucketLabel(ts, "day", "Asia/Tokyo")).toBe("2026-11-21");
    expect(bucketLabel(ts, "hour", "Asia/Tokyo")).toBe("2026-11-21 08:30");
  });
});

describe("snapshotTime", () => {
  it("writes DD-MM-YYYY HH:mm in the site's timezone", () => {
    const ts = Date.UTC(2026, 11, 1, 20, 7);
    expect(snapshotTime(ts, "UTC")).toBe("01-12-2026 20:07");
    expect(snapshotTime(ts, "Asia/Tokyo")).toBe("02-12-2026 05:07");
  });
});
