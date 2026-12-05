import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";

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
    <form className="search-form" role="search" onSubmit={handleSubmit}>
      <label htmlFor="search-input" className="form-label">
        Search for a city
      </label>
      <div className="input-group">
        <input
          id="search-input"
          className="form-control"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="e.g. Boston, MA, US"
          autoComplete="off"
        />
        <button
          type="submit"
          className="btn btn-primary"
          disabled={!trimmed || isLoading}
          aria-label="Search"
        >
          <FontAwesomeIcon icon={faMagnifyingGlass} />
        </button>
      </div>
    </form>
  );
}
