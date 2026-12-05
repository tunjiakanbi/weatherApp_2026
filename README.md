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
   OPENWEATHER_API_KEY=your-key-here
   ```

4. Restart `npm run dev`.

> **Note:** A new key can take a few hours to start working.

### How the key stays private

The browser never talks to OpenWeather. It calls `/api/weather`, a serverless function in [`api/weather.js`](api/weather.js) that adds the key and forwards the request. The key has no `VITE_` prefix, so Vite never puts it in the JavaScript sent to the browser.

The function only allows three requests, with checked inputs: find a city, name a position, and get the forecast. Successful answers are cached by Vercel (forecasts for 10 minutes, places for a day), which saves API calls.

During `npm run dev` and `npm run preview`, a small Vite plugin in `vite.config.js` runs the same function, so no Vercel tools are needed locally.

> If you used an earlier version of this app, rename `VITE_OPENWEATHER_API_KEY` to `OPENWEATHER_API_KEY` in `.env.local`. The dev server warns you if the old name is still there.

## Deploying to Vercel

1. Sign in at [vercel.com](https://vercel.com) with GitHub and choose **Add New → Project**.
2. Import this repository. Vercel detects Vite; keep the default build settings.
3. Under **Environment Variables**, add `OPENWEATHER_API_KEY` with your key, then deploy.

Every push to `main` then redeploys automatically. If you add or change the key later, redeploy so the app notices it: without a key at build time, the app runs on sample data.

> **Note:** `/api/weather` is public, like any website's API, so someone could call it directly and use up your daily calls. They can't see the key or make any other kind of request with it. Your daily call limit in OpenWeather caps the cost, and you can add a rate limit in Vercel's Firewall settings if you need one.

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
api/
  weather.js               Serverless function: calls OpenWeather with the private key
src/
  api/openWeather.js       Requests to /api/weather, error messages and the sample-data fallback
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
