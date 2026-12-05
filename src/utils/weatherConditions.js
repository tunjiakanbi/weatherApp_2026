import {
  faCloud,
  faCloudBolt,
  faCloudRain,
  faCloudShowersHeavy,
  faCloudSun,
  faSmog,
  faSnowflake,
  faSun,
  faWind,
} from "@fortawesome/free-solid-svg-icons";

const haze = { icon: faSmog, color: "#646060" };

// Keys are the `main` values OpenWeather uses: https://openweathermap.org/weather-conditions
const conditions = {
  Clear: { icon: faSun, color: "#bcaf27" },
  Clouds: { icon: faCloud, color: "#929292" },
  Drizzle: { icon: faCloudRain, color: "#6db0ab" },
  Rain: { icon: faCloudShowersHeavy, color: "#3e726e" },
  Thunderstorm: { icon: faCloudBolt, color: "#738667" },
  Snow: { icon: faSnowflake, color: "#8fa4b8" },
  Mist: haze,
  Smoke: haze,
  Haze: haze,
  Dust: haze,
  Fog: haze,
  Sand: haze,
  Ash: haze,
  Squall: { icon: faWind, color: "#898383" },
  Tornado: { icon: faWind, color: "#898383" },
};

const fallback = { icon: faCloudSun, color: "#929292" };

/** Icon and colour for a condition; never undefined, even for new or missing conditions. */
export const getCondition = (main) => conditions[main] ?? fallback;
