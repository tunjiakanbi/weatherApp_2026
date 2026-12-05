import { useState } from "react";
import { Search } from "lucide-react";

import { useWeatherContext } from "../context/WeatherContext";

export default function SearchForm() {
  const { search, status } = useWeatherContext();
  const [query, setQuery] = useState("");
  const trimmed = query.trim();
  const isLoading = status === "loading";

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
      <input
        id="search-input"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="e.g. Boston, MA, US"
        autoComplete="off"
        className="h-10 w-full rounded-md border border-neutral-300 bg-white px-4 text-sm placeholder:text-neutral-500 focus:border-neutral-500 focus:ring-2 focus:ring-neutral-300 focus:outline-none"
      />
      <button
        type="submit"
        disabled={!trimmed || isLoading}
        className="flex h-10 w-full items-center justify-center gap-2 rounded-md bg-neutral-800 text-sm text-white transition-colors hover:bg-neutral-900 focus-visible:ring-2 focus-visible:ring-neutral-400 focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:hover:bg-neutral-800"
      >
        <Search className="size-4" strokeWidth={2.5} aria-hidden="true" />
        Search
      </button>
    </form>
  );
}
