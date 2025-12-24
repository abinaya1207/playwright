export class homePagePOM {
  constructor(page) {
    this.page = page;
    this.cartCountLabel = page.locator(".btn-custom label");
    this.cartList = page.locator(".cart");
  }

  async addToCart(itemName) {
    await this.page
      .locator(".card-body")
      .filter({ hasText: itemName })
      .getByRole("button", { name: "Add To Cart" })
      .click();
    await this.cartCountLabel.waitFor();
  }

  async clickCart() {
    await this.cartCountLabel.click();
    await this.cartList.first().waitFor();
  }
}

module.exports = { homePagePOM };
