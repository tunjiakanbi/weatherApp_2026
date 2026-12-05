import { WeatherApiError } from "./errors";

const MESSAGES = {
  1: "Location access is turned off for this site. Allow it in your browser settings, or search for a city instead.",
  2: "Your location couldn't be found. Search for a city instead.",
  3: "Finding your location took too long. Try again, or search for a city instead.",
};

/**
 * Asks the browser for the user's position. Only called when they choose
 * "Use my location", so the permission prompt never appears unprompted.
 */
export function getCurrentPosition() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new WeatherApiError("This browser can't share your location. Search for a city instead."));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => resolve({ lat: coords.latitude, lon: coords.longitude }),
      (error) => reject(new WeatherApiError(MESSAGES[error.code] ?? MESSAGES[2])),
      { timeout: 15000, maximumAge: 10 * 60 * 1000 },
    );
  });
}
