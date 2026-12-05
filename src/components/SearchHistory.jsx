import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrashCan } from "@fortawesome/free-solid-svg-icons";

import { useWeatherContext } from "../context/WeatherContext";
import { formatLocation } from "../utils/formatLocation";

export default function SearchHistory() {
  const { history, search, removeLocation, clearHistory, status } = useWeatherContext();

  return (
    <section className="search-history" aria-labelledby="history-heading">
      <div className="search-history-header">
        <h2 id="history-heading">Search history</h2>
        {history.length > 0 && (
          <button type="button" className="btn btn-link btn-sm" onClick={clearHistory}>
            Clear all
          </button>
        )}
      </div>

      {history.length === 0 ? (
        <p className="text-body-secondary small">Places you search for will appear here.</p>
      ) : (
        <ul className="list-group">
          {history.map((location) => {
            const label = formatLocation(location);
            return (
              <li key={label} className="list-group-item search-history-item">
                <button
                  type="button"
                  className="search-history-place"
                  onClick={() => search(location)}
                  disabled={status === "loading"}
                >
                  {label}
                </button>
                <button
                  type="button"
                  className="search-history-remove"
                  onClick={() => removeLocation(location)}
                  aria-label={`Remove ${label} from history`}
                >
                  <FontAwesomeIcon icon={faTrashCan} />
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
