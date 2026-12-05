import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSpinner } from "@fortawesome/free-solid-svg-icons";

import { useWeatherContext } from "../context/WeatherContext";

export default function StatusMessage() {
  const { status, error, usingSampleData } = useWeatherContext();

  return (
    <>
      {usingSampleData && (
        <div className="alert alert-info">
          No API key is set, so every search shows sample data for Boston from February 2022.
          See the README to add your OpenWeather key.
        </div>
      )}
      <div aria-live="polite">
        {status === "loading" && (
          <p className="status-loading">
            <FontAwesomeIcon icon={faSpinner} spin /> Loading forecast…
          </p>
        )}
      </div>
      {status === "error" && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}
    </>
  );
}
