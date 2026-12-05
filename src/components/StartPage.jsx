import { CalendarDays, Cloud, MapPin, Wind } from "lucide-react";

import { useWeatherContext } from "../context/WeatherContext";
import { MY_LOCATION } from "../api/openWeather";
import { formatLocation } from "../utils/formatLocation";
import SearchForm from "./SearchForm";
import StatusMessage from "./StatusMessage";

// Full queries, so the US city is found rather than a namesake elsewhere.
const SUGGESTED_CITIES = [
  { label: "New York", query: "New York, NY, US" },
  { label: "Los Angeles", query: "Los Angeles, CA, US" },
  { label: "Chicago", query: "Chicago, IL, US" },
];

const RECENT_LIMIT = 3;

const FEATURES = [
  { label: "Current conditions", Icon: Cloud, tone: "text-weather-cloud" },
  { label: "8-day forecast", Icon: CalendarDays, tone: "text-weather-cloud" },
  { label: "Wind & humidity", Icon: Wind, tone: "text-weather-rain" },
];

function PlaceLinks({ id, title, places, onPick, disabled }) {
  return (
    <section aria-labelledby={id} className="text-center">
      <h3 id={id} className="text-sm font-semibold">
        {title}
      </h3>
      <ul className="mt-3 flex flex-wrap justify-center gap-x-7 gap-y-2">
        {places.map(({ key, label, target }) => (
          <li key={key}>
            <button
              type="button"
              onClick={() => onPick(target)}
              disabled={disabled}
              className="rounded text-primary hover:underline focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none disabled:cursor-wait md:text-sm"
            >
              {label}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Shown until a city is loaded: welcome, search, location, suggestions. */
export default function StartPage() {
  const { search, history, status } = useWeatherContext();
  const isLoading = status === "loading";

  const suggested = SUGGESTED_CITIES.map(({ label, query }) => ({ key: query, label, target: query }));
  const recent = history.slice(0, RECENT_LIMIT).map((location) => {
    const label = formatLocation(location);
    return { key: label, label, target: location };
  });

  return (
    // The sky fades to white over a fixed height, so text further down sits on white.
    <main className="flex-1 bg-[linear-gradient(to_bottom,var(--color-tinted),white_26rem)]">
      <div className="mx-auto flex w-full max-w-[38.5rem] flex-col px-4 pt-6 pb-12 sm:px-8 md:box-content md:pt-24">
        {/* On mobile the search comes first; from tablet up the welcome sits above it. */}
        <div className="order-2 mt-8 flex flex-col items-center text-center md:order-1 md:mt-0">
          <div className="flex size-14 items-center justify-center rounded-2xl bg-white ring-1 ring-line/70 md:size-[4.25rem] md:ring-0">
            <Cloud className="size-9 text-primary md:size-10" strokeWidth={2} aria-hidden="true" />
          </div>
          <h2 className="mt-6 text-2xl font-bold tracking-tight sm:text-3xl md:text-5xl">
            Your forecast starts here
          </h2>
          <p className="mt-3 text-ink-muted md:text-sm">
            Search for a city to see its current weather and forecast.
          </p>
        </div>

        <div className="order-1 md:order-2 md:mt-10">
          <SearchForm layout="hero" />
          <div className="mt-4 flex flex-col items-center gap-1.5">
            <button
              type="button"
              onClick={() => search(MY_LOCATION)}
              disabled={isLoading}
              className="flex h-10 w-full items-center justify-center gap-2 rounded-md border border-line bg-white px-3 text-primary transition-colors hover:bg-page focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none disabled:cursor-wait md:w-auto md:text-sm"
            >
              <MapPin className="size-4" aria-hidden="true" />
              Use my location
            </button>
            <p className="text-center text-sm text-ink-muted md:text-xs">
              Location is requested only when you choose this.
            </p>
          </div>
          <StatusMessage className="mt-6" />
        </div>

        <div className="order-3 mt-10 flex flex-col gap-8">
          <PlaceLinks
            id="suggested-heading"
            title="Suggested cities"
            places={suggested}
            onPick={search}
            disabled={isLoading}
          />
          {recent.length > 0 && (
            <PlaceLinks
              id="recent-heading"
              title="Recent searches"
              places={recent}
              onPick={search}
              disabled={isLoading}
            />
          )}

          <ul className="flex flex-col gap-4 border-t border-line pt-6 md:grid md:grid-cols-3 md:gap-0">
            {FEATURES.map(({ label, Icon, tone }) => (
              <li key={label} className="flex items-center gap-3 md:flex-col md:gap-2">
                <Icon className={`size-6 md:size-5 ${tone}`} strokeWidth={2.25} aria-hidden="true" />
                <span className="text-ink-muted md:text-sm">{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  );
}
