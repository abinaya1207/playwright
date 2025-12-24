import { expect } from "@playwright/test";

class cartPagePOM {
  constructor(page) {
    this.page = page;
    this.checkout = page.getByRole("button", { name: "Checkout" });
  }

  async goToCheckoutFromCart() {
    await this.checkout.click();
  }

  async verifyCartItem(itemName) {
    await expect(this.page.getByText(itemName)).toBeVisible();
  }
}

module.exports = { cartPagePOM };
