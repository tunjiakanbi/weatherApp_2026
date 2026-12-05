import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import { getCondition } from "../utils/weatherConditions";

const round = (value) => (Number.isFinite(value) ? Math.round(value) : "–");

export default function ForecastCard({ forecast, title, isDaily = false }) {
  const weather = forecast.weather?.[0];
  const condition = getCondition(weather?.main);
  const temperature = isDaily
    ? `${round(forecast.temp?.max)}° / ${round(forecast.temp?.min)}°`
    : `${round(forecast.temp)}°F`;

  return (
    <article className={`card forecast-card${isDaily ? " forecast-card-daily" : ""}`}>
      {title && <h3 className="card-header forecast-card-title">{title}</h3>}
      <div className="card-body">
        <div className="forecast-card-condition">
          <FontAwesomeIcon
            icon={condition.icon}
            style={{ color: condition.color }}
            size={isDaily ? "2x" : "3x"}
          />
          <span>{weather?.description ?? weather?.main ?? "Unknown"}</span>
        </div>
        <dl className="forecast-stats">
          <dt>{isDaily ? "High / Low" : "Temp"}</dt>
          <dd>{temperature}</dd>
          <dt>Wind</dt>
          <dd>{round(forecast.wind_speed)} mph</dd>
          <dt>Humidity</dt>
          <dd>{round(forecast.humidity)}%</dd>
          <dt>UV index</dt>
          <dd>{round(forecast.uvi)}</dd>
        </dl>
      </div>
    </article>
  );
}
