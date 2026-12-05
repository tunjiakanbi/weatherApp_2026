import {
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSnow,
  CloudSun,
  Sun,
  Tornado,
  Wind,
} from "lucide-react";

// Colour classes come from the Weather - Sky palette in index.css.
// Colour never stands alone: every icon is shown next to its written condition.
const cloud = "text-weather-cloud";
const rain = "text-weather-rain";
const sun = "text-weather-sun";

const fog = { Icon: CloudFog, tone: cloud };

// Keys are the `main` values OpenWeather uses: https://openweathermap.org/weather-conditions
const conditions = {
  Clear: { Icon: Sun, tone: sun },
  Clouds: { Icon: Cloud, tone: cloud },
  Drizzle: { Icon: CloudDrizzle, tone: rain },
  Rain: { Icon: CloudRain, tone: rain },
  Thunderstorm: { Icon: CloudLightning, tone: rain },
  Snow: { Icon: CloudSnow, tone: cloud },
  Mist: fog,
  Smoke: fog,
  Haze: fog,
  Dust: fog,
  Fog: fog,
  Sand: fog,
  Ash: fog,
  Squall: { Icon: Wind, tone: rain },
  Tornado: { Icon: Tornado, tone: rain },
};

const fallback = { Icon: CloudSun, tone: cloud };

/** Icon and colour class for a condition; never undefined, even for new or missing conditions. */
export const getCondition = (main) => conditions[main] ?? fallback;
