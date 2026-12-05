import { createElement } from "react";

import { getConditionIcon } from "../utils/weatherConditions";

/** The Lucide icon for an OpenWeather condition such as "Rain"; decorative. */
export default function WeatherIcon({ condition, ...props }) {
  return createElement(getConditionIcon(condition), { "aria-hidden": true, ...props });
}
