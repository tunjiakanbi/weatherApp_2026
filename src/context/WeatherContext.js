import { createContext, useContext } from "react";

export const WeatherContext = createContext(null);

export function useWeatherContext() {
  const context = useContext(WeatherContext);
  if (!context) throw new Error("useWeatherContext must be used inside <WeatherContext>");
  return context;
}
