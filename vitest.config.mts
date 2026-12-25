import { defineConfig } from "vitest/config";

export default defineConfig({
  // Lets tests use the same "@/..." import shortcut as the app.
  resolve: { tsconfigPaths: true },
  test: {
    // Browser tests live in tests/e2e and run with Playwright, not Vitest.
    include: ["src/**/*.test.{ts,tsx}"],
  },
});
