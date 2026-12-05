// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { GET } from "./weather.js";

const call = (query) => GET(new Request(`http://localhost/api/weather?${query}`));

describe("/api/weather", () => {
  let upstream;

  beforeEach(() => {
    vi.stubEnv("OPENWEATHER_API_KEY", "server-key");
    upstream = vi.fn(() => Promise.resolve(new Response("[]", { status: 200 })));
    vi.stubGlobal("fetch", upstream);
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  const upstreamUrl = () => new URL(upstream.mock.calls[0][0]);

  it("looks up a city, adding the key on the server", async () => {
    const response = await call("op=geocode&q=Boston%2C%20MA%2C%20US");

    expect(response.status).toBe(200);
    expect(upstreamUrl().pathname).toBe("/geo/1.0/direct");
    expect(upstreamUrl().searchParams.get("q")).toBe("Boston, MA, US");
    expect(upstreamUrl().searchParams.get("appid")).toBe("server-key");
    expect(response.headers.get("cache-control")).toContain("s-maxage=86400");
  });

  it("gets the forecast with fixed units, so callers can't change the request", async () => {
    await call("op=onecall&lat=44.95&lon=-93.09&units=metric&appid=stolen");

    const url = upstreamUrl();
    expect(url.pathname).toBe("/data/3.0/onecall");
    expect(url.searchParams.get("lat")).toBe("44.95");
    expect(url.searchParams.get("units")).toBe("imperial");
    expect(url.searchParams.get("exclude")).toBe("minutely,hourly,alerts");
    expect(url.searchParams.getAll("appid")).toEqual(["server-key"]);
  });

  it("names a position with reverse geocoding", async () => {
    await call("op=reverse&lat=44.95&lon=-93.09");
    expect(upstreamUrl().pathname).toBe("/geo/1.0/reverse");
  });

  it.each([
    ["an unknown request", "op=weather&q=x"],
    ["a missing request type", "q=Boston"],
    ["an empty city", "op=geocode&q=%20"],
    ["a city name that is too long", `op=geocode&q=${"a".repeat(101)}`],
    ["missing coordinates", "op=onecall&lat=44.95"],
    ["coordinates out of range", "op=onecall&lat=95&lon=0"],
    ["coordinates that aren't numbers", "op=reverse&lat=abc&lon=1"],
  ])("rejects %s without calling OpenWeather", async (_name, query) => {
    const response = await call(query);
    expect(response.status).toBe(400);
    expect(upstream).not.toHaveBeenCalled();
  });

  it("explains when the key isn't set on the server", async () => {
    vi.stubEnv("OPENWEATHER_API_KEY", "");
    const response = await call("op=geocode&q=Boston");

    expect(response.status).toBe(503);
    expect(await response.json()).toEqual({
      message: "OPENWEATHER_API_KEY is not set on the server.",
    });
    expect(upstream).not.toHaveBeenCalled();
  });

  it("passes OpenWeather's errors through without caching them", async () => {
    upstream.mockResolvedValueOnce(new Response('{"cod":401}', { status: 401 }));
    const response = await call("op=onecall&lat=1&lon=2");

    expect(response.status).toBe(401);
    expect(response.headers.get("cache-control")).toBe("no-store");
  });

  it("reports when OpenWeather can't be reached", async () => {
    upstream.mockRejectedValueOnce(new TypeError("fetch failed"));
    expect((await call("op=onecall&lat=1&lon=2")).status).toBe(502);
  });
});
