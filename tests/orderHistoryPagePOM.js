import { expect } from "@playwright/test";

class orderHistoryPagePOM {
  constructor(page) {
    this.page = page;
    this.orderHistoryButton = page.locator("td label");
    this.orderIdRow = page.locator("[scope='row']");
  }

  async checkOrderHistory() {
    const orderIds = await this.getOrderIds();
    await this.page.getByText("Orders History Page").click();
    await this.orderIdRow.first().waitFor();
    const orderHistoryIds = await this.orderIdRow.allTextContents();
    await this.verifyOrderID(orderIds, orderHistoryIds);
    for (const item of orderIds) {
      try {
        await this.page
          .locator("tr.ng-star-inserted")
          .filter({ hasText: item.trim() })
          .getByRole("button", { name: "View" })
          .click({ force: true });
      } catch (err) {
        console.log(err);
      }
      await expect(this.page.getByText(item)).toBeVisible();
      await this.page.getByText(" View Orders ").click();
    }
  }

  async getOrderIds() {
    const orderIds = (await this.orderHistoryButton.allTextContents())
      .filter((item) => !item.includes("Orders History Page"))
      .map((item) => item.trim().split("|").join(""));
    return orderIds;
  }

  async verifyOrderID(orderIds, orderHistoryIds) {
    expect(
      orderIds.every((item) => orderHistoryIds.includes(item.trim()))
    ).toBeTruthy();
  }

  async verifyorderSuccessMessage(orderSuccessMessage) {
    await expect(this.page.getByText(orderSuccessMessage)).toBeVisible();
  }
}

module.exports = { orderHistoryPagePOM };
