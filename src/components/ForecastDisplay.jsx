import { useWeatherContext } from "../context/WeatherContext";
import CurrentForecast from "./CurrentForecast";
import DailyForecast from "./DailyForecast";

export default function ForecastDisplay() {
  const { data, status } = useWeatherContext();

  if (!data) {
    return status === "idle" ? (
      <p className="text-neutral-500 md:text-sm">
        Search for a city to see its current weather and forecast.
      </p>
    ) : null;
  }

  const { location, timezone, current, daily } = data;
  return (
    <div className="flex flex-col gap-8">
      <CurrentForecast location={location} timezone={timezone} current={current} />
      <DailyForecast timezone={timezone} daily={daily} />
    </div>
  );
}
