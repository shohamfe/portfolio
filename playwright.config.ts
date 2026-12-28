import { defineConfig, devices } from "@playwright/test";

const PORT = 3100;
const BASE_URL = `http://localhost:${PORT}`;

export default defineConfig({
  testDir: "e2e",
  forbidOnly: Boolean(process.env.CI),
  use: { ...devices["Desktop Chrome"], baseURL: BASE_URL },
  webServer: {
    command: `npm run start -- -p ${PORT}`,
    url: BASE_URL,
  },
});
