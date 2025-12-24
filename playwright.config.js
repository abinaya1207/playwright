import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  // timeout: 40 * 1000,
  reporter: "html",
  // expect: {
  //   timeout: 40 * 1000,
  // },
  use: {
    Name: "Chromium",
    headless: false,
    screenshot: "on",
    trace: "retain-on-failure",
  },
});
