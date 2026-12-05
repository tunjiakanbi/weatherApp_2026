# Weather Dashboard

Search any city for its current weather and an 8-day forecast. Places you search are kept in a history list, so you can bring them back with one click.

Built with React 19, Vite and [Tailwind CSS](https://tailwindcss.com/), with icons from [Lucide](https://lucide.dev/) and weather from the [OpenWeather](https://openweathermap.org/) API.

![Weather Dashboard showing current conditions and an 8-day forecast for Boston](docs/screenshot.png)

## Getting started

You need [Node.js](https://nodejs.org/) 22.22 or newer (or 24.15+).

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

**No API key?** The app still runs. Without a key it shows built-in sample data for Boston (from February 2022), whatever you search for.

## Adding your OpenWeather API key

1. Create a free account at [openweathermap.org](https://home.openweathermap.org/users/sign_up).
2. Subscribe to [One Call API 3.0](https://openweathermap.org/api/one-call-3). It includes 1,000 free calls a day, but OpenWeather asks for a payment card. You can set a daily call limit in your account so you're never charged.
3. Copy `.env.example` to `.env.local` and paste your key:

   ```
   VITE_OPENWEATHER_API_KEY=your-key-here
   ```

4. Restart `npm run dev`.

> **Note:** A new key can take a few hours to start working.
>
> **Note:** Anything in a `VITE_` variable is included in the JavaScript sent to the browser, so anyone using a deployed copy of this app can see the key. That's fine for a personal project with a daily call limit. For a public deployment, call OpenWeather from a small server or serverless function instead, so the key stays private.

## Searching

Type a city name. To pick between places with the same name, add a country code, and for US cities a state code too: `Paris, FR`, `Portland, OR, US`.

The start page also offers:

- **Suggested cities:** New York, Los Angeles and Chicago, one click each.
- **Recent searches:** your last three places, loaded by their saved coordinates.
- **Use my location:** the browser asks for your location only when you click this. The app names the nearest place with OpenWeather's reverse geocoding (one extra call on the free plan) and shows the forecast for your exact position.

## Colours

The colours follow the Weather - Sky style sheet and are defined once, as Tailwind theme colours, in `src/index.css`. Weather icons are coloured by condition in `src/utils/weatherConditions.js`: slate blue for clouds, snow and fog; teal for rain, storms and wind; amber for clear skies and the UV index. Colour is never used on its own: every icon sits next to its written condition.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build for production into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm test` | Run the tests in watch mode |
| `npm run test:run` | Run the tests once |
| `npm run lint` | Check the code with ESLint |

## Project structure

```
src/
  api/openWeather.js       API calls, error messages and the sample-data fallback
  api/geolocation.js       The browser location request for "Use my location"
  hooks/useWeather.js      Loading, error and result state for a search
  hooks/useSearchHistory.js  Search history, saved in localStorage
  context/WeatherContext.js  Shares state with the components
  components/              Start page, banner, search form, history, forecast cards (styled with Tailwind)
  utils/                   Date and number formatting, location labels, weather icons
  fixtures/                Sample data, used without an API key and in tests
```

## What changed in the 2026 update

This project began in 2022 as a Create React App project ([original repo](https://github.com/blondfro/weather-app)). The 2026 update:

- moves from Create React App and React 17 to Vite and React 19
- switches to One Call API 3.0, since OpenWeather retired version 2.5
- adds loading and error states, so a city that isn't found, a bad API key or a network failure shows a message instead of breaking the page
- fixes the forecast dates, which were a day off and used the viewer's time zone instead of the city's
- saves each place in the history with its coordinates, so it always loads the same place again
- encodes search text properly, so names like `St. John's` work
- adds tests (Vitest and Testing Library), a responsive layout and accessibility improvements
- restyles the app to a new design with Tailwind CSS, replacing Bootstrap, and Lucide icons, replacing Font Awesome
- adds a start page with suggested cities, recent searches and "Use my location", and the Weather - Sky colours
