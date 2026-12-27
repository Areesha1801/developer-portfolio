import { defineConfig, devices } from "@playwright/test";

const isCI = Boolean(process.env.CI);

// Not 3000, so the tests never open a dev server that is already running.
const port = 3100;

export default defineConfig({
  testDir: "./tests/e2e",
  // A forgotten test.only would silently skip every other test.
  forbidOnly: isCI,
  reporter: [[isCI ? "github" : "list"], ["html", { open: "never" }]],
  use: {
    baseURL: `http://localhost:${port}`,
    // Keeps a step-by-step recording in the report when a test fails.
    trace: "retain-on-failure",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  // Serves the production build, so "next build" has to run first.
  webServer: {
    command: `npm run start -- --port ${port}`,
    url: `http://localhost:${port}`,
  },
});
