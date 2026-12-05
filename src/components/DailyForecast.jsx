import ForecastCard from "./ForecastCard";
import { formatDay } from "../utils/dates";

export default function DailyForecast({ timezone, daily }) {
  if (daily.length === 0) return null;

  return (
    <section aria-labelledby="daily-heading" className="@container">
      <h2 id="daily-heading" className="text-xl font-semibold tracking-tight">
        {daily.length}-day forecast
      </h2>
      <ol className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 @[40rem]:grid-cols-4">
        {daily.map((day, index) => {
          // daily[0] is today in the searched city; each entry's own timestamp gives its date.
          const { weekday, date } = formatDay(day.dt, timezone);
          return (
            <li key={day.dt} className="flex">
              <ForecastCard forecast={day} day={index === 0 ? "Today" : weekday} date={date} />
            </li>
          );
        })}
      </ol>
    </section>
  );
}
