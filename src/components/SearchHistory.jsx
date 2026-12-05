import { Trash2 } from "lucide-react";

import { useWeatherContext } from "../context/WeatherContext";
import { formatLocation } from "../utils/formatLocation";

export default function SearchHistory() {
  const { history, search, removeLocation, clearHistory, status } = useWeatherContext();

  return (
    <section aria-labelledby="history-heading">
      <div className="flex items-center justify-between">
        <h2 id="history-heading" className="text-sm font-semibold">
          Search history
        </h2>
        {history.length > 0 && (
          <button
            type="button"
            onClick={clearHistory}
            className="rounded px-2 py-1 text-sm hover:bg-neutral-200 focus-visible:ring-2 focus-visible:ring-neutral-400 focus-visible:outline-none"
          >
            Clear all
          </button>
        )}
      </div>

      {history.length === 0 ? (
        <p className="mt-1 text-xs text-neutral-500">Places you search for will appear here.</p>
      ) : (
        <ul className="mt-3 flex flex-col gap-2">
          {history.map((location) => {
            const label = formatLocation(location);
            return (
              <li key={label} className="flex items-center rounded-md bg-white">
                <button
                  type="button"
                  onClick={() => search(location)}
                  disabled={status === "loading"}
                  className="flex-1 rounded-l-md px-2 py-3 text-left text-xs hover:bg-neutral-50 focus-visible:ring-2 focus-visible:ring-neutral-400 focus-visible:outline-none disabled:cursor-wait"
                >
                  {label}
                </button>
                <button
                  type="button"
                  onClick={() => removeLocation(location)}
                  aria-label={`Remove ${label} from history`}
                  className="rounded-r-md px-3 py-3 text-neutral-900 hover:bg-neutral-50 hover:text-red-700 focus-visible:ring-2 focus-visible:ring-neutral-400 focus-visible:outline-none"
                >
                  <Trash2 className="size-4" aria-hidden="true" />
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
