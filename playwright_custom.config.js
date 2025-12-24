import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  reporter: "html",

  projects: [
    {
      name: "chrome",
      use: {
        browserName: "chromium",
        headless: false,
        trace: "retain-on-failure",
        screenshot: "only-on-failure",
      },
    },

    {
      name: "Safari",
      use: {
        browserName: "webkit",
        headless: true,
        trace: "retain-on-failure",
        screenshot: "only-on-failure",
      },
    },
  ],
});
