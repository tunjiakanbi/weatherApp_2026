import { describeWeather, round } from "../utils/format";
import WeatherIcon from "./WeatherIcon";

/** One day of the daily forecast. Rows whose values are missing are left out. */
export default function ForecastCard({ forecast, day, date }) {
  const weather = describeWeather(forecast);

  const high = round(forecast.temp?.max);
  const low = round(forecast.temp?.min);
  const wind = round(forecast.wind_speed);
  const humidity = round(forecast.humidity);
  const uvi = round(forecast.uvi);

  const rows = [
    high !== null && low !== null && ["High / Low", `${high}° / ${low}°`],
    wind !== null && ["Wind", `${wind} mph`],
    humidity !== null && ["Humidity", `${humidity}%`],
    uvi !== null && ["UV index", uvi],
  ].filter(Boolean);

  return (
    <article className="flex w-full flex-col overflow-hidden rounded-md border border-line bg-white">
      {/* The blue band groups the day; it says nothing about the weather. */}
      <h3 className="flex flex-col bg-primary px-3 py-3 text-sm font-semibold text-white sm:px-5 sm:py-4">
        {day}
        <span className="mt-0.5 text-xs font-normal">{date}</span>
      </h3>

      <div className="flex flex-1 flex-col p-3 sm:px-5 sm:pt-4 sm:pb-5">
        <p className="flex items-center gap-1.5 text-xs capitalize">
          <WeatherIcon condition={weather.main} className="size-5 shrink-0" />
          {weather.text}
        </p>

        <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-2 gap-y-1.5 text-xs">
          {rows.map(([label, value]) => (
            <div key={label} className="contents">
              <dt className="text-ink-muted">{label}</dt>
              <dd className="text-right font-semibold whitespace-nowrap">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </article>
  );
}
