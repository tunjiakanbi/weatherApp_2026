import CurrentForecast from "./CurrentForecast";
import DailyForecast from "./DailyForecast";

export default function ForecastDisplay({ data }) {
  const { location, timezone, current, daily } = data;
  return (
    <div className="flex flex-col gap-8">
      <CurrentForecast location={location} timezone={timezone} current={current} />
      <DailyForecast timezone={timezone} daily={daily} />
    </div>
  );
}
