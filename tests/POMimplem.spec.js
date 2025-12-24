import { test, expect } from "@playwright/test";
import { POMmanager } from "./POMmanager.js";
const testdata = JSON.parse(
  JSON.stringify(require("../utils/POMimplem_testData.json"))
);

test("Optimizing assignment", async ({ page }) => {
  const userName = testdata.userName;
  const passwordInp = testdata.passwordInp;
  const itemName = testdata.itemName;
  const CVVNo = testdata.CVVNo;
  const nameoncard = testdata.nameoncard;
  const searchCountry = testdata.searchCountry;
  const orderSuccessMessage = "THANKYOU FOR THE ORDER";
  console.log(userName, passwordInp, itemName, CVVNo, nameoncard);

  const POMManager = new POMmanager(page);
  const loginWebPage = POMManager.getLoginPage();
  await loginWebPage.goTo();
  await loginWebPage.login(userName, passwordInp);
  const homeWebPage = POMManager.gethomePage();
  await homeWebPage.addToCart(itemName);
  await homeWebPage.clickCart();
  const cartWebPage = POMManager.getcartPage();
  await cartWebPage.verifyCartItem(itemName);
  await cartWebPage.goToCheckoutFromCart();
  const checkoutWebPage = POMManager.getcheckoutPage();
  await checkoutWebPage.checkoutOrder(
    CVVNo,
    nameoncard,
    userName,
    searchCountry
  );
  const orderHistoryPage = POMManager.getorderHistoryPage();
  await orderHistoryPage.verifyorderSuccessMessage(orderSuccessMessage);
  await orderHistoryPage.checkOrderHistory();
});
