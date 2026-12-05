import { useCallback, useMemo } from "react";

import Banner from "./components/Banner";
import SearchForm from "./components/SearchForm";
import SearchHistory from "./components/SearchHistory";
import StatusMessage from "./components/StatusMessage";
import ForecastDisplay from "./components/ForecastDisplay";
import StartPage from "./components/StartPage";

import { WeatherContext } from "./context/WeatherContext";
import { isUsingSampleData } from "./api/openWeather";
import useWeather from "./hooks/useWeather";
import useSearchHistory from "./hooks/useSearchHistory";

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
      <div className="flex min-h-screen flex-col">
        <Banner />
        {data ? (
          <div className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-6 sm:px-8 sm:py-8 lg:grid-cols-[255px_minmax(0,1fr)]">
            <aside className="flex flex-col gap-8 md:max-w-md lg:max-w-none">
              <SearchForm />
              <SearchHistory />
            </aside>
            <main className="min-w-0">
              <StatusMessage className="mb-6" />
              <ForecastDisplay data={data} />
            </main>
          </div>
        ) : (
          <StartPage />
        )}
      </div>
    </WeatherContext>
  );
}
