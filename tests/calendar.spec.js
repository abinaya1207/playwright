const { test, expect } = require("@playwright/test");

test("calendar", async ({ page }) => {
  const month = "7";
  const year = "2028";
  const date = "12";
  const dateExpected = [month, date, year];
  let receivedArray = [];

  await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/offers");
  await page.locator(".react-date-picker__calendar-button__icon").click();
  await page.locator(".react-calendar__navigation__label__labelText").click();
  await page.locator(".react-calendar__navigation__label__labelText").click();
  await page.getByText(year).click();
  page
    .locator(".react-calendar__tile")
    .nth(Number(month) - 1)
    .click();
  await page.locator("//abbr[text()='" + date + "']").click();
  const arrayExpected = page.locator(
    ".react-date-picker__inputGroup input[data-input='true']"
  );
  for (let i = 0; i < dateExpected.length; i++) {
    receivedArray.push(await arrayExpected.nth(i).inputValue());
  }
  expect(receivedArray).toEqual(dateExpected);
});
