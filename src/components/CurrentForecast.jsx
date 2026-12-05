import ForecastCard from "./ForecastCard";
import { formatDay } from "../utils/dates";
import { formatLocation } from "../utils/formatLocation";

export default function CurrentForecast({ location, timezone, current }) {
  const { weekday, date } = formatDay(current.dt, timezone);
  return (
    <section className="current-forecast" aria-labelledby="current-heading">
      <h2 id="current-heading">{formatLocation(location)}</h2>
      <p className="text-body-secondary">
        {weekday}, {date} · Current conditions
      </p>
      <ForecastCard forecast={current} />
    </section>
  );
}
