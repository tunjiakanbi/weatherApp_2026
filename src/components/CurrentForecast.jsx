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
    { label: "Wind", value: show(current.wind_speed, " mph"), Icon: Wind },
    { label: "Humidity", value: show(current.humidity, "%"), Icon: Droplet },
    { label: "UV index", value: show(current.uvi), Icon: Sun },
  ];

  return (
    <section aria-labelledby="current-heading">
      <h2 id="current-heading" className="text-xl font-semibold tracking-tight">
        {formatLocation(location)}
      </h2>
      <p className="mt-0.5 text-xs text-neutral-500">
        {weekday}, {date} · Current conditions
      </p>

      <div className="@container mt-4 rounded-md border border-neutral-200 bg-white p-5 sm:p-6">
        <div className="flex flex-col gap-6 @lg:flex-row @lg:items-center @lg:justify-between">
          <div className="flex items-center gap-4">
            <WeatherIcon condition={weather.main} className="size-12 shrink-0" strokeWidth={1.5} />
            <div>
              <p className="text-6xl leading-none font-bold tracking-tight">{show(current.temp, "°F")}</p>
              <p className="mt-2 text-center text-sm text-neutral-500 capitalize">{weather.text}</p>
            </div>
          </div>

          <dl className="grid grid-cols-3 gap-4 @lg:w-1/2 @lg:max-w-sm">
            {stats.map(({ label, value, Icon }) => (
              <div key={label}>
                <dt className="flex flex-col gap-2 text-xs text-neutral-500">
                  <Icon className="size-5 text-neutral-900" aria-hidden="true" />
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
