import { useWeatherContext } from "../context/WeatherContext";
import CurrentForecast from "./CurrentForecast";
import DailyForecast from "./DailyForecast";

export default function ForecastDisplay() {
  const { data, status } = useWeatherContext();

  if (!data) {
    return status === "idle" ? (
      <p className="empty-state">Search for a city to see its current weather and forecast.</p>
    ) : null;
  }

  const { location, timezone, current, daily } = data;
  return (
    <div className="forecast">
      <CurrentForecast location={location} timezone={timezone} current={current} />
      <DailyForecast timezone={timezone} daily={daily} />
    </div>
  );
}
