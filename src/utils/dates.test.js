import { describe, expect, it } from "vitest";
import { formatDay } from "./dates";

describe("formatDay", () => {
  // 2022-02-11 03:00 UTC: still Feb 10 in New York, already Feb 11 in Tokyo.
  const timestamp = Date.UTC(2022, 1, 11, 3, 0) / 1000;

  it("uses the forecast's time zone, not the viewer's", () => {
    expect(formatDay(timestamp, "America/New_York")).toEqual({
      weekday: "Thursday",
      date: "Feb 10, 2022",
    });
    expect(formatDay(timestamp, "Asia/Tokyo")).toEqual({
      weekday: "Friday",
      date: "Feb 11, 2022",
    });
  });

  it("falls back to the viewer's time zone for an unknown zone", () => {
    expect(() => formatDay(timestamp, "Not/AZone")).not.toThrow();
  });
});
