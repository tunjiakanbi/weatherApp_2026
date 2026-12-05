import { useCallback, useEffect, useState } from "react";
import { formatLocation } from "../utils/formatLocation";

export const STORAGE_KEY = "weatherApp.searchHistory";
export const MAX_ITEMS = 10;

const isSavedLocation = (item) =>
  item !== null &&
  typeof item === "object" &&
  typeof item.name === "string" &&
  Number.isFinite(item.lat) &&
  Number.isFinite(item.lon);

function readHistory() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(parsed) ? parsed.filter(isSavedLocation) : [];
  } catch {
    return [];
  }
}

const sameLocation = (a, b) => formatLocation(a) === formatLocation(b);

/**
 * Places the user has searched for, newest first, saved in localStorage.
 * Each entry keeps its coordinates, so searching it again skips the name lookup
 * and always returns the same place.
 */
export default function useSearchHistory() {
  const [history, setHistory] = useState(readHistory);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  }, [history]);

  const addLocation = useCallback((location) => {
    const { name, state, country, lat, lon } = location;
    const entry = { name, state, country, lat, lon };
    setHistory((prev) =>
      [entry, ...prev.filter((item) => !sameLocation(item, entry))].slice(0, MAX_ITEMS),
    );
  }, []);

  const removeLocation = useCallback((location) => {
    setHistory((prev) => prev.filter((item) => !sameLocation(item, location)));
  }, []);

  const clearHistory = useCallback(() => setHistory([]), []);

  return { history, addLocation, removeLocation, clearHistory };
}
