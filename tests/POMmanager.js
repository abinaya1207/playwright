import { loginPagePOM } from "./loginPagePOM.js";
import { homePagePOM } from "./homePagePOM.js";
import { cartPagePOM } from "./cartPagePOM.js";
import { orderHistoryPagePOM } from "./orderHistoryPagePOM.js";
import { checkoutPagePOM } from "./checkoutPagePOM.js";

class POMmanager {
  constructor(page) {
    this.loginWebPage = new loginPagePOM(page);
    this.homeWebPage = new homePagePOM(page);
    this.cartWebPage = new cartPagePOM(page);
    this.orderHistoryWebPage = new orderHistoryPagePOM(page);
    this.checkoutWebPage = new checkoutPagePOM(page);
  }

  getLoginPage() {
    return this.loginWebPage;
  }

  gethomePage() {
    return this.homeWebPage;
  }

  getcartPage() {
    return this.cartWebPage;
  }

  getorderHistoryPage() {
    return this.orderHistoryWebPage;
  }

  getcheckoutPage() {
    return this.checkoutWebPage;
  }
}

module.exports = { POMmanager };
