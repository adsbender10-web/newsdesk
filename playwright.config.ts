import { defineConfig, devices } from "@playwright/test";

const port = 3100;

export default defineConfig({
  testDir: "./tests/e2e",
  reporter: [["list"]],
  fullyParallel: true,
  workers: 4,
  use: {
    baseURL: `http://localhost:${port}`,
    // Uses the Edge already installed with Windows, so no browser is downloaded.
    channel: process.env.E2E_CHANNEL ?? "msedge",
  },
  projects: [
    { name: "phone", use: { ...devices["Pixel 7"] } },
    { name: "desktop", use: { viewport: { width: 1280, height: 800 } } },
  ],
  webServer: {
    command: `pnpm start --port ${port}`,
    url: `http://localhost:${port}`,
    reuseExistingServer: false,
  },
});
