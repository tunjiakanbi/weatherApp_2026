import sampleLocations from "../fixtures/sampleLocation.json";
import sampleForecast from "../fixtures/sampleForecast.json";
import { WeatherApiError } from "./errors";
import { getCurrentPosition } from "./geolocation";

const BASE_URL = "https://api.openweathermap.org";
export const UNITS = "imperial";

export { WeatherApiError };

const getApiKey = () => import.meta.env.VITE_OPENWEATHER_API_KEY;

/** With no API key configured, the app runs on built-in sample data. */
export const isUsingSampleData = () => !getApiKey();

const NEW_KEY_NOTE = "A new key can take a few hours to start working.";

/** Shown when a request is refused with 401, naming which request failed. */
const KEY_REJECTED = {
  geocoding: `The weather service rejected the API key while looking up the city. Check VITE_OPENWEATHER_API_KEY. ${NEW_KEY_NOTE}`,
  forecast: `The weather service rejected the API key while getting the forecast. Check VITE_OPENWEATHER_API_KEY and that the key is subscribed to One Call API 3.0. ${NEW_KEY_NOTE}`,
};

async function getJson(url, signal, keyRejectedMessage) {
  let response;
  try {
    response = await fetch(url, { signal });
  } catch (error) {
    if (error.name === "AbortError") throw error;
    throw new WeatherApiError(
      "Couldn't reach the weather service. Check your connection and try again.",
    );
  }

  if (response.status === 401) {
    throw new WeatherApiError(keyRejectedMessage);
  }
  if (response.status === 429) {
    throw new WeatherApiError("Too many requests. Wait a minute and try again.");
  }
  if (!response.ok) {
    throw new WeatherApiError(
      `The weather service returned an error (${response.status}). Try again later.`,
    );
  }
  return response.json();
}

/** Turns a place name such as "Boston, MA, US" into coordinates. */
export async function findLocation(query, { signal } = {}) {
  const params = new URLSearchParams({ q: query, limit: "1", appid: getApiKey() });
  const results = await getJson(
    `${BASE_URL}/geo/1.0/direct?${params}`,
    signal,
    KEY_REJECTED.geocoding,
  );

  if (!Array.isArray(results) || results.length === 0) {
    throw new WeatherApiError(
      `No place called "${query}" was found. Try adding a state or country code, e.g. "Springfield, IL, US".`,
    );
  }
  const { name, state, country, lat, lon } = results[0];
  return { name, state, country, lat, lon };
}

/** Names the place at a position, e.g. from the browser's location. */
export async function findPlaceName({ lat, lon }, { signal } = {}) {
  const params = new URLSearchParams({ lat, lon, limit: "1", appid: getApiKey() });
  const results = await getJson(
    `${BASE_URL}/geo/1.0/reverse?${params}`,
    signal,
    KEY_REJECTED.geocoding,
  );
  const place = Array.isArray(results) ? results[0] : null;
  // Keep the user's own coordinates: the nearest named place can be miles away.
  if (!place) return { name: "Your location", lat, lon };
  return { name: place.name, state: place.state, country: place.country, lat, lon };
}

/** Current conditions and the daily forecast (One Call API 3.0). */
export async function getForecast({ lat, lon }, { signal } = {}) {
  const params = new URLSearchParams({
    lat,
    lon,
    units: UNITS,
    exclude: "minutely,hourly,alerts",
    appid: getApiKey(),
  });
  const data = await getJson(
    `${BASE_URL}/data/3.0/onecall?${params}`,
    signal,
    KEY_REJECTED.forecast,
  );
  return { timezone: data.timezone, current: data.current, daily: data.daily ?? [] };
}

/** Pass as a search target to use the browser's location. */
export const MY_LOCATION = Object.freeze({ myLocation: true });

async function resolveLocation(target, signal) {
  if (typeof target === "string") return findLocation(target, { signal });
  if (target === MY_LOCATION) {
    return findPlaceName(await getCurrentPosition(), { signal });
  }
  return target;
}

/**
 * Fetches everything the dashboard shows.
 * `target` is a place name to look up, a location saved earlier (with lat/lon),
 * or MY_LOCATION.
 */
export async function fetchWeather(target, { signal } = {}) {
  if (isUsingSampleData()) {
    return { location: sampleLocations[0], ...sampleForecastData() };
  }
  const location = await resolveLocation(target, signal);
  const forecast = await getForecast(location, { signal });
  return { location, ...forecast };
}

function sampleForecastData() {
  const { timezone, current, daily } = sampleForecast;
  return { timezone, current, daily };
}
