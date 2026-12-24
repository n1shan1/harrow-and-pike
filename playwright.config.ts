import { defineConfig } from "@playwright/test";

const PORT = 3126;

export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  use: { baseURL: `http://localhost:${PORT}`, actionTimeout: 10_000, trace: "retain-on-failure" },
  webServer: [
    { command: "node e2e/lead-system.mjs", url: "http://localhost:3127" },
    {
      command: `npm run start -- --port ${PORT}`,
      url: `http://localhost:${PORT}`,
      env: { LEADS_URL: "http://localhost:3127", LEADS_FORM_ID: "00000000-0000-4000-8000-000000000008", LEADS_KEY: "", DASHBOARD_URL: "https://dashboard.example.com" },
    },
  ],
});
