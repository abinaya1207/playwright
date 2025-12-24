import { expect } from "@playwright/test";

class checkoutPagePOM {
  constructor(page) {
    this.page = page;
    this.CVV = page.locator(".title:has-text('CVV Code ')+input");
    this.nameOnCard = page.locator(".title:has-text('Name on Card ')+input");
    this.billingEmail = page.locator(".details__user label");
    this.selectCountry = page.locator("[placeholder='Select Country']");
  }

  async checkoutOrder(CVVNo, nameoncard, emailInp, searchCountry) {
    await this.CVV.fill(CVVNo);
    await this.nameOnCard.fill(nameoncard);
    await this.verifyBillingEmail(emailInp);
    await this.selectCountry.pressSequentially(this.getKeyword(searchCountry), {
      delay: 150,
    });
    await this.page.getByText(searchCountry, { exact: true }).click();
    await this.page.getByText("PLACE ORDER").click();
  }

  async verifyBillingEmail(emailInp) {
    expect(await this.billingEmail.textContent()).toStrictEqual(emailInp);
  }

  getKeyword(searchCountry) {
    return searchCountry.slice(0, 2);
  }
}

module.exports = { checkoutPagePOM };
