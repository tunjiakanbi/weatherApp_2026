/**
 * Serverless proxy for OpenWeather (Vercel function at /api/weather).
 *
 * The API key lives only here, in OPENWEATHER_API_KEY, and is never sent to the
 * browser. Only three fixed requests are allowed, with checked inputs, so the
 * endpoint can't be used to reach anything else on OpenWeather with the key.
 *
 *   /api/weather?op=geocode&q=Boston,MA,US   city name → place (Geocoding API)
 *   /api/weather?op=reverse&lat=..&lon=..    position → place name
 *   /api/weather?op=onecall&lat=..&lon=..    current weather and daily forecast (One Call 3.0)
 */

const BASE_URL = "https://api.openweathermap.org";
const MAX_QUERY_LENGTH = 100;

function coordinates(params) {
  const lat = Number(params.get("lat"));
  const lon = Number(params.get("lon"));
  const valid =
    params.get("lat") !== null &&
    params.get("lon") !== null &&
    Number.isFinite(lat) &&
    Number.isFinite(lon) &&
    Math.abs(lat) <= 90 &&
    Math.abs(lon) <= 180;
  return valid ? { lat: String(lat), lon: String(lon) } : null;
}

const OPERATIONS = {
  geocode: {
    path: "/geo/1.0/direct",
    cacheSeconds: 24 * 60 * 60,
    params(params) {
      const q = params.get("q")?.trim();
      return q && q.length <= MAX_QUERY_LENGTH ? { q, limit: "1" } : null;
    },
  },
  reverse: {
    path: "/geo/1.0/reverse",
    cacheSeconds: 24 * 60 * 60,
    params(params) {
      const coords = coordinates(params);
      return coords && { ...coords, limit: "1" };
    },
  },
  onecall: {
    path: "/data/3.0/onecall",
    cacheSeconds: 10 * 60,
    params(params) {
      const coords = coordinates(params);
      return coords && { ...coords, units: "imperial", exclude: "minutely,hourly,alerts" };
    },
  },
};

const json = (status, body) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });

export async function GET(request) {
  const params = new URL(request.url).searchParams;
  const operation = OPERATIONS[params.get("op")];
  if (!operation) return json(400, { message: "Unknown weather request." });

  const query = operation.params(params);
  if (!query) return json(400, { message: "Missing or invalid search details." });

  const key = process.env.OPENWEATHER_API_KEY;
  if (!key) {
    return json(503, { message: "OPENWEATHER_API_KEY is not set on the server." });
  }

  let upstream;
  try {
    upstream = await fetch(
      `${BASE_URL}${operation.path}?${new URLSearchParams({ ...query, appid: key })}`,
    );
  } catch {
    return json(502, { message: "Couldn't reach OpenWeather." });
  }

  // Pass OpenWeather's status through (401 bad key, 429 too many requests, ...),
  // and let Vercel's edge cache successful answers to save API calls.
  return new Response(await upstream.text(), {
    status: upstream.status,
    headers: {
      "content-type": "application/json",
      "cache-control": upstream.ok
        ? `public, s-maxage=${operation.cacheSeconds}, stale-while-revalidate=60`
        : "no-store",
    },
  });
}
