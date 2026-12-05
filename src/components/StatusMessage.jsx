import { CircleAlert, Info, LoaderCircle } from "lucide-react";

import { useWeatherContext } from "../context/WeatherContext";

export default function StatusMessage() {
  const { status, error, usingSampleData } = useWeatherContext();

  return (
    <>
      {usingSampleData && (
        <div className="mb-6 flex gap-3 rounded-md border border-neutral-200 bg-white p-4 text-sm text-neutral-700">
          <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <p>
            No API key is set, so every search shows sample data for Boston from February 2022.
            See the README to add your OpenWeather key.
          </p>
        </div>
      )}
      <div aria-live="polite">
        {status === "loading" && (
          <p className="mb-6 flex items-center gap-2 text-sm text-neutral-500">
            <LoaderCircle className="size-4 animate-spin" aria-hidden="true" /> Loading forecast…
          </p>
        )}
      </div>
      {status === "error" && (
        <div
          role="alert"
          className="mb-6 flex gap-3 rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-800"
        >
          <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <p>{error}</p>
        </div>
      )}
    </>
  );
}
