import { CircleAlert, Info, LoaderCircle } from "lucide-react";

import { useWeatherContext } from "../context/WeatherContext";

/** Sample-data notice, loading and errors. `className` spaces it only when something shows. */
export default function StatusMessage({ className = "" }) {
  const { status, error, usingSampleData } = useWeatherContext();
  const showing = usingSampleData || status === "loading" || status === "error";

  return (
    <div className={`flex flex-col gap-4 ${showing ? className : ""}`}>
      {usingSampleData && (
        <div className="flex gap-3 rounded-md border border-line bg-white p-4 text-sm">
          <Info className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
          <p>
            No API key is set, so every search shows sample data for Boston from February 2022.
            See the README to add your OpenWeather key.
          </p>
        </div>
      )}
      <div aria-live="polite" className="empty:hidden">
        {status === "loading" && (
          <p className="flex items-center gap-2 text-sm text-ink-muted">
            <LoaderCircle className="size-4 animate-spin text-primary" aria-hidden="true" /> Loading
            forecast…
          </p>
        )}
      </div>
      {status === "error" && (
        // Alerts keep their own red, never the amber weather accent.
        <div
          role="alert"
          className="flex gap-3 rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-800"
        >
          <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <p>{error}</p>
        </div>
      )}
    </div>
  );
}
