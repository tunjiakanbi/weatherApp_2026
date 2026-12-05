import { createElement } from "react";

import { getCondition } from "../utils/weatherConditions";

/** The coloured Lucide icon for an OpenWeather condition such as "Rain"; decorative. */
export default function WeatherIcon({ condition, className = "", ...props }) {
  const { Icon, tone } = getCondition(condition);
  return createElement(Icon, { "aria-hidden": true, className: `${tone} ${className}`, ...props });
}
