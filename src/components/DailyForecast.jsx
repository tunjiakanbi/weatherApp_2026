import ForecastCard from "./ForecastCard";
import { formatDay } from "../utils/dates";

export default function DailyForecast({ timezone, daily }) {
  if (daily.length === 0) return null;

  return (
    <section className="daily-forecast" aria-labelledby="daily-heading">
      <h2 id="daily-heading">{daily.length}-day forecast</h2>
      <ol className="daily-forecast-list">
        {daily.map((day, index) => {
          // daily[0] is today in the searched city; each entry's own timestamp gives its date.
          const { weekday, date } = formatDay(day.dt, timezone);
          return (
            <li key={day.dt}>
              <ForecastCard
                isDaily
                forecast={day}
                title={
                  <>
                    {index === 0 ? "Today" : weekday}
                    <small>{date}</small>
                  </>
                }
              />
            </li>
          );
        })}
      </ol>
    </section>
  );
}
