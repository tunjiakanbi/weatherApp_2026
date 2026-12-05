/** Rounds a number for display, or returns null when the value is missing. */
export const round = (value) => (Number.isFinite(value) ? Math.round(value) : null);

/** The condition text OpenWeather gives, e.g. "overcast clouds". */
export const describeWeather = (forecast) => {
  const weather = forecast.weather?.[0];
  return { main: weather?.main, text: weather?.description ?? weather?.main ?? "Unknown" };
};
