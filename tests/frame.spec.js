const { test, expect } = require("@playwright/test");

test("popup", async ({ page }) => {
  await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
  //listener for alert
  await page.on("dialog", (dialog) => {
    dialog.accept();
  });

  await page.locator("#confirmbtn").click();
});

test("frames", async ({ page }) => {
  await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
  const frame = page.frameLocator("#courses-iframe");
  await frame.getByPlaceholder("Enter your name").fill("Abinaya");
  await frame.locator("#email").fill("balmu@ab1.com");
  await frame.getByText("Submit").click();
});

test("hidden", async ({ page }) => {
  await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
  await expect(page.locator("#displayed-text")).toBeVisible();
  await page.locator("#hide-textbox").click();
  expect(page.locator("#displayed-text")).toBeHidden();
});

test("screenshot", async ({ page }) => {
  await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
  await page.locator("#displayed-text").screenshot({ path: "Locator.png" });
  await expect(page.locator("#displayed-text")).toBeVisible();
  await page.locator("#hide-textbox").click();
  await page.screenshot({ path: "wholePageShot.png" });
  expect(await page.locator("#displayed-text")).toBeHidden();
  expect(await page.screenshot()).toMatchSnapshot("wholePageShot.png");
});
