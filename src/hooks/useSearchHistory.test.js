import { describe, expect, it } from "vitest";
import { act, renderHook } from "@testing-library/react";
import useSearchHistory, { MAX_ITEMS, STORAGE_KEY } from "./useSearchHistory";

const boston = { name: "Boston", state: "Massachusetts", country: "US", lat: 42.36, lon: -71.06 };
const paris = { name: "Paris", country: "FR", lat: 48.86, lon: 2.35 };

const stored = () => JSON.parse(localStorage.getItem(STORAGE_KEY));

describe("useSearchHistory", () => {
  it("adds places newest first, without duplicates, and saves them", () => {
    const { result } = renderHook(() => useSearchHistory());
    act(() => result.current.addLocation(boston));
    act(() => result.current.addLocation(paris));
    act(() => result.current.addLocation({ ...boston, lat: 42.3601 }));

    expect(result.current.history.map((p) => p.name)).toEqual(["Boston", "Paris"]);
    expect(stored()).toHaveLength(2);
  });

  it("removes one place, or clears all", () => {
    const { result } = renderHook(() => useSearchHistory());
    act(() => result.current.addLocation(boston));
    act(() => result.current.addLocation(paris));

    act(() => result.current.removeLocation(boston));
    expect(result.current.history).toEqual([paris]);

    act(() => result.current.clearHistory());
    expect(result.current.history).toEqual([]);
    expect(stored()).toEqual([]);
  });

  it(`keeps at most ${MAX_ITEMS} places`, () => {
    const { result } = renderHook(() => useSearchHistory());
    for (let i = 0; i < MAX_ITEMS + 3; i++) {
      act(() => result.current.addLocation({ name: `Town ${i}`, lat: i, lon: i }));
    }
    expect(result.current.history).toHaveLength(MAX_ITEMS);
    expect(result.current.history[0].name).toBe(`Town ${MAX_ITEMS + 2}`);
  });

  it("loads saved history and ignores corrupt or invalid entries", () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([boston, "old string entry", { name: "No coords" }]));
    expect(renderHook(() => useSearchHistory()).result.current.history).toEqual([boston]);

    localStorage.setItem(STORAGE_KEY, "{not json");
    expect(renderHook(() => useSearchHistory()).result.current.history).toEqual([]);
  });
});
