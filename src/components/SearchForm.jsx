import { useState } from "react";
import { Search } from "lucide-react";

import { useWeatherContext } from "../context/WeatherContext";

/**
 * `layout="sidebar"` stacks the button under the box.
 * `layout="hero"` (start page) puts them side by side from tablet width up.
 */
export default function SearchForm({ layout = "sidebar" }) {
  const { search, status } = useWeatherContext();
  const [query, setQuery] = useState("");
  const trimmed = query.trim();
  const isLoading = status === "loading";
  const hero = layout === "hero";

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!trimmed || isLoading) return;
    if (await search(trimmed)) setQuery("");
  };

  return (
    <form role="search" onSubmit={handleSubmit} className="flex flex-col gap-1.5">
      <label htmlFor="search-input" className="text-sm">
        Search for a city
      </label>
      <div className={`flex flex-col gap-1.5 ${hero ? "md:flex-row md:gap-3" : ""}`}>
        <input
          id="search-input"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="e.g. Boston, MA, US"
          autoComplete="off"
          className={`h-10 w-full min-w-0 rounded-md border border-line bg-white px-4 text-sm placeholder:text-ink-muted focus:border-primary focus:ring-2 focus:ring-primary/30 focus:outline-none ${hero ? "md:flex-1" : ""}`}
        />
        <button
          type="submit"
          disabled={!trimmed || isLoading}
          className={`flex h-10 w-full shrink-0 items-center justify-center gap-2 rounded-md bg-primary text-sm text-white transition-colors hover:bg-primary-hover focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:hover:bg-primary ${hero ? "md:w-auto md:px-3" : ""}`}
        >
          <Search className="size-4" strokeWidth={2.5} aria-hidden="true" />
          Search
        </button>
      </div>
    </form>
  );
}
