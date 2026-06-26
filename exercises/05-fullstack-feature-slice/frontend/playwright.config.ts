import { defineConfig } from "@playwright/test";

/**
 * Playwright config for the end-to-end scenario of exercise 05.
 *
 * Run the API (port 5000) and `npm run dev` (port 5173) before `npm run e2e`,
 * or wire up `webServer` here once the slice works end-to-end.
 */
export default defineConfig({
  testDir: "./e2e",
  use: {
    baseURL: "http://localhost:5173",
  },
});
