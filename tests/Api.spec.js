import { test, expect, request } from "@playwright/test";
const APIUtils = require("../utils/APIUtils.js");
const payload = { userEmail: "balmu@ab.com", userPassword: "Abinaya@123" };
const orderPayload = {
  orders: [
    { country: "Antarctica", productOrderedId: "68a961459320a140fe1ca57a" },
  ],
};

test("Loging in with token", async ({ page }) => {
  const context = await request.newContext();
  const APiUtils = new APIUtils(context, payload, orderPayload);
  const token = await APiUtils.getToken();
  await page.addInitScript((value) => {
    window.localStorage.setItem("token", value);
  }, token);
  await page.goto("https://rahulshettyacademy.com/client/");
  const orderID = await APiUtils.getOrderID();
  //order id =68a961459320a140fe1ca57a
  await page.locator("[routerlink*='myorders']").click();
  const orderHistoryIds = await page.locator("[scope='row']").allTextContents();
  // expect(
  //   orderID.every((item) => orderHistoryIds.includes(item.trim()))
  // ).toBeTruthy();
  await expect(orderHistoryIds.includes(orderID[0])).toBeTruthy();
  for (const item of orderID) {
    await page
      .locator("tr.ng-star-inserted")
      .filter({ hasText: item.trim() })
      .getByRole("button", { name: "View" })
      .click({ force: true });

    await expect(page.getByText(item)).toBeVisible();
    await page.getByText(" View Orders ").click();
  }
});
