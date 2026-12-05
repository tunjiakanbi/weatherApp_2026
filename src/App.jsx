import { useCallback, useMemo } from "react";

import Banner from "./components/Banner";
import SearchForm from "./components/SearchForm";
import SearchHistory from "./components/SearchHistory";
import StatusMessage from "./components/StatusMessage";
import ForecastDisplay from "./components/ForecastDisplay";

import { WeatherContext } from "./context/WeatherContext";
import { isUsingSampleData } from "./api/openWeather";
import useWeather from "./hooks/useWeather";
import useSearchHistory from "./hooks/useSearchHistory";

import "./App.css";

export default function App() {
  const { status, data, error, search: loadWeather } = useWeather();
  const { history, addLocation, removeLocation, clearHistory } = useSearchHistory();

  /** Loads a place name or saved location; returns true if it worked. */
  const search = useCallback(
    async (target) => {
      const result = await loadWeather(target);
      if (result) addLocation(result.location);
      return Boolean(result);
    },
    [loadWeather, addLocation],
  );

  const value = useMemo(
    () => ({
      status,
      data,
      error,
      usingSampleData: isUsingSampleData(),
      search,
      history,
      removeLocation,
      clearHistory,
    }),
    [status, data, error, search, history, removeLocation, clearHistory],
  );

  return (
    <WeatherContext value={value}>
      <div className="app">
        <Banner />
        <aside className="app-sidebar">
          <SearchForm />
          <SearchHistory />
        </aside>
        <main className="app-content">
          <StatusMessage />
          <ForecastDisplay />
        </main>
      </div>
    </WeatherContext>
  );
}
