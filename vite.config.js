import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

/**
 * Serves /api/weather from api/weather.js during `npm run dev` and `npm run preview`,
 * the same function Vercel runs in production, so no Vercel tools are needed locally.
 */
function weatherApi() {
  const mount = (middlewares, loadHandler, logger) =>
    middlewares.use("/api/weather", async (req, res) => {
      try {
        const { GET } = await loadHandler();
        const response = await GET(new Request(new URL(req.originalUrl, "http://localhost")));
        res.statusCode = response.status;
        response.headers.forEach((value, name) => res.setHeader(name, value));
        res.end(await response.text());
      } catch (error) {
        logger.error(error);
        res.statusCode = 500;
        res.setHeader("content-type", "application/json");
        res.end(JSON.stringify({ message: "The local weather API failed." }));
      }
    });

  return {
    name: "weather-api",
    configureServer(server) {
      // Reloaded on each request, so edits to api/weather.js apply without a restart.
      mount(server.middlewares, () => server.ssrLoadModule("/api/weather.js"), server.config.logger);
    },
    configurePreviewServer(server) {
      mount(server.middlewares, () => import("./api/weather.js"), server.config.logger);
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  if (env.VITE_OPENWEATHER_API_KEY) {
    console.warn(
      "\n⚠ VITE_OPENWEATHER_API_KEY is no longer used. Rename it to OPENWEATHER_API_KEY in .env.local:" +
        "\n  VITE_ variables are sent to the browser; this key must stay on the server.\n",
    );
  }

  // Server-only (no VITE_ prefix), so it never reaches the browser bundle.
  process.env.OPENWEATHER_API_KEY ??= env.OPENWEATHER_API_KEY;
  // The browser learns only whether a key exists, to fall back to sample data without one.
  process.env.VITE_SAMPLE_DATA ??= env.OPENWEATHER_API_KEY ? "false" : "true";

  return {
    plugins: [react(), tailwindcss(), weatherApi()],
    test: {
      environment: "jsdom",
      setupFiles: "./src/test/setup.js",
      restoreMocks: true,
      unstubEnvs: true,
      unstubGlobals: true,
    },
  };
});
