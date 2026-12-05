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
    <article className="flex w-full flex-col rounded-md border border-neutral-200 bg-white p-3 sm:p-5">
      <h3 className="flex flex-col text-sm font-semibold">
        {day}
        <span className="mt-0.5 text-xs font-normal text-neutral-500">{date}</span>
      </h3>

      <p className="mt-5 flex items-center gap-1.5 text-xs capitalize">
        <WeatherIcon condition={weather.main} className="size-5 shrink-0" />
        {weather.text}
      </p>

      <dl className="mt-5 grid grid-cols-[auto_1fr] gap-x-2 gap-y-1.5 text-xs">
        {rows.map(([label, value]) => (
          <div key={label} className="contents">
            <dt className="text-neutral-500">{label}</dt>
            <dd className="text-right font-semibold whitespace-nowrap">{value}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}
