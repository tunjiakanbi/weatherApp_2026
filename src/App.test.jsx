import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import App from "./App";
import sampleForecast from "./fixtures/sampleForecast.json";

const geocodeBoston = [
  { name: "Boston", state: "Massachusetts", country: "US", lat: 42.36, lon: -71.06 },
];

/** The URL of the nth request the app made to /api/weather. */
const requestUrl = (fetchMock, n) => new URL(fetchMock.mock.calls[n][0], "http://localhost");

const jsonResponse = (body, status = 200) =>
  Promise.resolve(new Response(JSON.stringify(body), { status }));

/** Answers geocoding and forecast requests; override either per test. */
function mockApi({ geocode = () => jsonResponse(geocodeBoston), forecast = () => jsonResponse(sampleForecast) } = {}) {
  const fetchMock = vi.fn((url) => (/op=(geocode|reverse)/.test(String(url)) ? geocode(url) : forecast(url)));
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

async function searchFor(text) {
  const user = userEvent.setup();
  await user.type(screen.getByLabelText(/search for a city/i), text);
  await user.click(screen.getByRole("button", { name: "Search" }));
  return user;
}

describe("App", () => {
  beforeEach(() => {
    vi.stubEnv("VITE_SAMPLE_DATA", "false");
  });

  it("shows the current weather and the daily forecast with correct dates", async () => {
    const fetchMock = mockApi();
    render(<App />);
    await searchFor("boston");

    expect(await screen.findByRole("heading", { name: "Boston, Massachusetts, US" })).toBeInTheDocument();
    expect(screen.getByText(/Thursday, Feb 10, 2022 · Current conditions/)).toBeInTheDocument();

    const daily = screen.getByRole("region", { name: "8-day forecast" });
    const days = within(daily).getAllByRole("heading", { level: 3 });
    expect(days).toHaveLength(8);
    // daily[0] is today, not tomorrow.
    expect(days[0]).toHaveTextContent("TodayFeb 10, 2022");
    expect(days[1]).toHaveTextContent("FridayFeb 11, 2022");

    // The browser calls our own API; the key is added on the server, never here.
    const forecastUrl = requestUrl(fetchMock, 1);
    expect(forecastUrl.pathname).toBe("/api/weather");
    expect(forecastUrl.searchParams.get("op")).toBe("onecall");
    expect(forecastUrl.searchParams.has("appid")).toBe(false);
  });

  it("encodes the search text and saves the place to history", async () => {
    const fetchMock = mockApi();
    render(<App />);
    await searchFor("St. John's, CA");

    await screen.findByRole("heading", { name: "Boston, Massachusetts, US" });
    expect(requestUrl(fetchMock, 0).searchParams.get("q")).toBe("St. John's, CA");
    expect(screen.getByLabelText(/search for a city/i)).toHaveValue("");

    const history = screen.getByRole("region", { name: "Search history" });
    expect(within(history).getByRole("button", { name: "Boston, Massachusetts, US" })).toBeInTheDocument();
  });

  it("searches a saved place by its coordinates, without a name lookup", async () => {
    const fetchMock = mockApi();
    render(<App />);
    const user = await searchFor("boston");
    await screen.findByRole("heading", { name: "Boston, Massachusetts, US" });
    fetchMock.mockClear();

    await user.click(screen.getByRole("button", { name: "Boston, Massachusetts, US" }));
    await screen.findByRole("heading", { name: "Boston, Massachusetts, US" });
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(String(fetchMock.mock.calls[0][0])).toContain("lat=42.36&lon=-71.06");
  });

  it("explains when a place isn't found, and doesn't save it", async () => {
    mockApi({ geocode: () => jsonResponse([]) });
    render(<App />);
    await searchFor("Atlantis");

    expect(await screen.findByRole("alert")).toHaveTextContent('No place called "Atlantis" was found');
    expect(screen.queryByRole("region", { name: "Recent searches" })).not.toBeInTheDocument();
  });

  it("explains a rejected API key on the forecast request", async () => {
    mockApi({ forecast: () => jsonResponse({ cod: 401, message: "Invalid API key" }, 401) });
    render(<App />);
    await searchFor("boston");

    const alert = await screen.findByRole("alert");
    expect(alert).toHaveTextContent(/rejected the API key while getting the forecast/);
    expect(alert).toHaveTextContent(/One Call API 3.0/);
  });

  it("explains a rejected API key on the city lookup, without blaming One Call", async () => {
    mockApi({ geocode: () => jsonResponse({ cod: 401, message: "Invalid API key" }, 401) });
    render(<App />);
    await searchFor("boston");

    const alert = await screen.findByRole("alert");
    expect(alert).toHaveTextContent(/rejected the API key while looking up the city/);
    expect(alert).toHaveTextContent(/can take a few hours/);
    expect(alert).not.toHaveTextContent(/One Call/);
  });

  it("explains a network failure", async () => {
    mockApi({ geocode: () => Promise.reject(new TypeError("Failed to fetch")) });
    render(<App />);
    await searchFor("boston");

    expect(await screen.findByRole("alert")).toHaveTextContent(/Couldn't reach the weather service/);
  });

  it("doesn't crash on a weather condition it doesn't know", async () => {
    const unusual = structuredClone(sampleForecast);
    unusual.current.weather[0] = { id: 999, main: "Meteor shower", description: "meteor shower" };
    mockApi({ forecast: () => jsonResponse(unusual) });
    render(<App />);
    await searchFor("boston");

    expect(await screen.findByText("meteor shower")).toBeInTheDocument();
  });

  it("ignores empty searches", async () => {
    const fetchMock = mockApi();
    render(<App />);
    await userEvent.setup().type(screen.getByLabelText(/search for a city/i), "   ");

    expect(screen.getByRole("button", { name: "Search" })).toBeDisabled();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("shows sample data, without calling the API, when no key is set", async () => {
    vi.stubEnv("VITE_SAMPLE_DATA", "true");
    const fetchMock = mockApi();
    render(<App />);

    expect(screen.getByText(/No API key is set/)).toBeInTheDocument();
    await searchFor("anywhere");
    expect(await screen.findByRole("heading", { name: "Boston, Massachusetts, US" })).toBeInTheDocument();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  describe("start page", () => {
    it("searches a suggested US city with its state and country", async () => {
      const fetchMock = mockApi();
      render(<App />);

      expect(screen.getByRole("heading", { name: "Your forecast starts here" })).toBeInTheDocument();
      const suggested = screen.getByRole("region", { name: "Suggested cities" });
      expect(within(suggested).getAllByRole("button").map((b) => b.textContent)).toEqual([
        "New York",
        "Los Angeles",
        "Chicago",
      ]);

      await userEvent.setup().click(within(suggested).getByRole("button", { name: "Los Angeles" }));
      await screen.findByRole("heading", { name: "Boston, Massachusetts, US" });
      expect(requestUrl(fetchMock, 0).searchParams.get("q")).toBe("Los Angeles, CA, US");
    });

    it("lists recent searches and loads them by their coordinates", async () => {
      localStorage.setItem(
        "weatherApp.searchHistory",
        JSON.stringify([{ name: "Chicago", state: "Illinois", country: "US", lat: 41.88, lon: -87.63 }]),
      );
      const fetchMock = mockApi();
      render(<App />);

      const recent = screen.getByRole("region", { name: "Recent searches" });
      await userEvent.setup().click(within(recent).getByRole("button", { name: "Chicago, Illinois, US" }));
      await screen.findByRole("heading", { name: "Chicago, Illinois, US" });
      expect(fetchMock).toHaveBeenCalledTimes(1);
      expect(String(fetchMock.mock.calls[0][0])).toContain("lat=41.88&lon=-87.63");
    });
  });

  describe("use my location", () => {
    const stubGeolocation = (getCurrentPosition) =>
      Object.defineProperty(navigator, "geolocation", {
        value: { getCurrentPosition: vi.fn(getCurrentPosition) },
        configurable: true,
      });

    afterEach(() => {
      delete navigator.geolocation;
    });

    it("names the place at the browser's position and shows its forecast", async () => {
      stubGeolocation((resolve) => resolve({ coords: { latitude: 44.95, longitude: -93.09 } }));
      const fetchMock = mockApi();
      render(<App />);

      await userEvent.setup().click(screen.getByRole("button", { name: "Use my location" }));
      await screen.findByRole("heading", { name: "Boston, Massachusetts, US" });

      const reverseUrl = requestUrl(fetchMock, 0);
      expect(reverseUrl.searchParams.get("op")).toBe("reverse");
      expect(reverseUrl.searchParams.get("lat")).toBe("44.95");
      // The forecast uses the user's own coordinates, not the named place's.
      expect(String(fetchMock.mock.calls[1][0])).toContain("lat=44.95&lon=-93.09");
    });

    it("explains when location access is denied", async () => {
      stubGeolocation((_resolve, reject) => reject({ code: 1 }));
      const fetchMock = mockApi();
      render(<App />);

      await userEvent.setup().click(screen.getByRole("button", { name: "Use my location" }));
      expect(await screen.findByRole("alert")).toHaveTextContent(/Location access is turned off/);
      expect(fetchMock).not.toHaveBeenCalled();
    });
  });
});
