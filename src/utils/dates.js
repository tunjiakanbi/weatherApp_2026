const weekdayFormat = (timeZone) =>
  new Intl.DateTimeFormat("en-US", { timeZone, weekday: "long" });
const dateFormat = (timeZone) =>
  new Intl.DateTimeFormat("en-US", { timeZone, month: "short", day: "numeric", year: "numeric" });

/**
 * Formats a Unix timestamp (in seconds) as a weekday and date.
 * Pass the forecast's IANA time zone so days match the searched city,
 * not the viewer's clock. Without one, the viewer's time zone is used.
 */
export function formatDay(unixSeconds, timeZone) {
  const date = new Date(unixSeconds * 1000);
  try {
    return { weekday: weekdayFormat(timeZone).format(date), date: dateFormat(timeZone).format(date) };
  } catch {
    // Unknown time zone: fall back to the viewer's.
    return { weekday: weekdayFormat().format(date), date: dateFormat().format(date) };
  }
}
