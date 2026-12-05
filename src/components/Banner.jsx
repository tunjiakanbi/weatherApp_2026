import { useState } from "react";
import { formatDay } from "../utils/dates";

export default function Banner() {
  // Read the clock once, when the banner first renders.
  const [today] = useState(() => formatDay(Date.now() / 1000));
  return (
    <header className="bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-5 sm:px-8 md:flex-row md:items-center md:justify-between md:py-7">
        <h1 className="text-2xl font-semibold tracking-tight">Weather Dashboard</h1>
        <p className="text-sm text-neutral-500 md:text-xs">
          {today.weekday}, {today.date}
        </p>
      </div>
    </header>
  );
}
