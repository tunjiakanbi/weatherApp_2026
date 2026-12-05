import { useState } from "react";
import { formatDay } from "../utils/dates";

export default function Banner() {
  // Read the clock once, when the banner first renders.
  const [today] = useState(() => formatDay(Date.now() / 1000));
  return (
    <header className="app-banner">
      <h1>Weather Dashboard</h1>
      <p>
        {today.weekday}, {today.date}
      </p>
    </header>
  );
}
