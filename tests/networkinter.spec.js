import { test, expect, request } from "@playwright/test";
const APIUtils = require("../utils/APIUtils.js");
const payload = { userEmail: "balmu@ab.com", userPassword: "Abinaya@123" };
const orderPayload = {
  orders: [
    { country: "Antarctica", productOrderedId: "68a961459320a140fe1ca57a" },
  ],
};
const fakePayLoadOrders = { data: [], message: "No Orders" };

test("Loging in with token", async ({ page }) => {
  const context = await request.newContext();
  const APiUtils = new APIUtils(context, payload, orderPayload);
  const token = await APiUtils.getToken();
  await page.addInitScript((value) => {
    window.localStorage.setItem("token", value);
  }, token);
  await page.goto("https://rahulshettyacademy.com/client/");
  const orderID = await APiUtils.getOrderID();

  await page.route(
    "https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
    async (route) => {
      const response = await page.request.fetch(route.request());

      route.fulfill({
        response,
        body: JSON.stringify(fakePayLoadOrders),
      });
      await page.locator("[routerlink*='myorders']").click();
      await page.waitForResponse(
        "https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*"
      );
    }
  );
});
/*await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
    async route => {
      const response = await page.request.fetch(route.request());
      let body = JSON.stringify(fakePayLoadOrders);
      route.fulfill(
        {
          response,
          body, 
 
        });
      //intercepting response -APi response-> { playwright fakeresponse}->browser->render data on front end
    });*/
