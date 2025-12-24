const { test, expect } = require("@playwright/test");

test.describe.configure({ mode: "parallel" });

test(" @web browser context", async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();
  const userName = page.locator("#username");
  const password = page.locator("[name='password']");
  const submit = page.locator(".btn-md");
  //parent to child traverse
  const items = page.locator(".card-body a");

  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  console.log(await page.title());
  await userName.fill("rahulshettyacademy");
  await password.fill("learing");
  await submit.click();
  console.log(await page.locator("[style*='block']").textContent());

  //loging in
  await userName.fill("rahulshettyacademy");
  await password.fill("learning");
  await submit.click();
  console.log(await items.first().textContent());
  console.log(await items.nth(1).textContent());
  const itemsArray = await items.allTextContents();
  console.log(itemsArray);
});

test("page login", async ({ page }) => {
  await page.goto("https://google.com");
  console.log(await page.title());
  await expect(page).toHaveTitle("Google");
});

test("child tab and windows", async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();
  const userName = page.locator("#username");

  const docLink = await page.locator("[href*='documents-request']");

  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

  const [newPage] = await Promise.all([
    context.waitForEvent("page"),
    docLink.click(),
  ]);
  const text = await newPage.locator("[href*='@']").textContent();
  const domain = text.split("@")[1];
  console.log(domain);

  await userName.fill(domain);
  console.log("username : " + (await userName.inputValue()).toString());
});

test("Loginin form", async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();
  const userName = page.locator("#username");
  const password = page.locator("[name='password']");
  const submit = page.locator(".btn-md");
  const dropdown = page.locator("select.form-control");
  const user = page.locator("[value='user']");
  const okButton = page.locator("#okayBtn");

  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  await userName.fill("rahulshettyacademy");
  await password.fill("learning");
  console.log("username " + (await userName.inputValue()));
  await user.click();
  await okButton.click();
  await expect(user).toBeChecked();
  await dropdown.selectOption("consult");
  await expect(dropdown).toHaveValue("consult");
  await submit.click();
});
