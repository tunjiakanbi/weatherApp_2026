import {
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSun,
  CloudSnow,
  Sun,
  Tornado,
  Wind,
} from "lucide-react";

// Keys are the `main` values OpenWeather uses: https://openweathermap.org/weather-conditions
const icons = {
  Clear: Sun,
  Clouds: Cloud,
  Drizzle: CloudDrizzle,
  Rain: CloudRain,
  Thunderstorm: CloudLightning,
  Snow: CloudSnow,
  Mist: CloudFog,
  Smoke: CloudFog,
  Haze: CloudFog,
  Dust: CloudFog,
  Fog: CloudFog,
  Sand: CloudFog,
  Ash: CloudFog,
  Squall: Wind,
  Tornado: Tornado,
};

/** Icon component for a condition; never undefined, even for new or missing conditions. */
export const getConditionIcon = (main) => icons[main] ?? CloudSun;
