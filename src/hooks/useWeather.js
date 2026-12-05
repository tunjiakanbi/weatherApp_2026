import { useCallback, useEffect, useRef, useState } from "react";
import { fetchWeather, WeatherApiError } from "../api/openWeather";

/**
 * Loads weather for a place and tracks loading and error states.
 * A new search cancels one still in progress, so a slow earlier response
 * can never overwrite a newer one.
 */
export default function useWeather() {
  const [state, setState] = useState({ status: "idle", data: null, error: null });
  const controllerRef = useRef(null);

  useEffect(() => () => controllerRef.current?.abort(), []);

  /** Resolves to the loaded data, or null if the search failed or was replaced. */
  const search = useCallback(async (target) => {
    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;

    setState((prev) => ({ ...prev, status: "loading", error: null }));
    try {
      const data = await fetchWeather(target, { signal: controller.signal });
      if (controller.signal.aborted) return null;
      setState({ status: "success", data, error: null });
      return data;
    } catch (error) {
      if (controller.signal.aborted) return null;
      if (!(error instanceof WeatherApiError)) console.error(error);
      setState((prev) => ({
        status: "error",
        data: prev.data,
        error:
          error instanceof WeatherApiError
            ? error.message
            : "Something went wrong loading the forecast. Try again.",
      }));
      return null;
    }
  }, []);

  return { ...state, search };
}
