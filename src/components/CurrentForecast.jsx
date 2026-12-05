import { Droplet, Sun, Wind } from "lucide-react";

import { formatDay } from "../utils/dates";
import { describeWeather, round } from "../utils/format";
import WeatherIcon from "./WeatherIcon";
import { formatLocation } from "../utils/formatLocation";

const show = (value, unit = "") => {
  const rounded = round(value);
  return rounded === null ? "–" : `${rounded}${unit}`;
};

export default function CurrentForecast({ location, timezone, current }) {
  const { weekday, date } = formatDay(current.dt, timezone);
  const weather = describeWeather(current);

  const stats = [
    // Teal groups the atmospheric measures; amber marks the UV metric, not a UV warning.
    { label: "Wind", value: show(current.wind_speed, " mph"), Icon: Wind, tone: "text-weather-rain" },
    { label: "Humidity", value: show(current.humidity, "%"), Icon: Droplet, tone: "text-weather-rain" },
    { label: "UV index", value: show(current.uvi), Icon: Sun, tone: "text-weather-sun" },
  ];

  return (
    <section aria-labelledby="current-heading">
      <h2 id="current-heading" className="text-xl font-semibold tracking-tight">
        {formatLocation(location)}
      </h2>
      <p className="mt-0.5 text-xs text-ink-muted">
        {weekday}, {date} · Current conditions
      </p>

      <div className="@container mt-4 rounded-md border border-line bg-tinted p-5 sm:p-6">
        <div className="flex flex-col gap-6 @lg:flex-row @lg:items-center @lg:justify-between">
          <div className="flex items-center gap-4">
            <WeatherIcon condition={weather.main} className="size-12 shrink-0" strokeWidth={1.5} />
            <div>
              <p className="text-6xl leading-none font-bold tracking-tight text-primary">{show(current.temp, "°F")}</p>
              <p className="mt-2 text-center text-sm text-ink-muted capitalize">{weather.text}</p>
            </div>
          </div>

          <dl className="grid grid-cols-3 gap-4 @lg:w-1/2 @lg:max-w-sm">
            {stats.map(({ label, value, Icon, tone }) => (
              <div key={label}>
                <dt className="flex flex-col gap-2 text-xs text-ink-muted">
                  <Icon className={`size-5 ${tone}`} aria-hidden="true" />
                  {label}
                </dt>
                <dd className="mt-1 text-sm font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
