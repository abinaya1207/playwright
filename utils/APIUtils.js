const { expect, request } = require("@playwright/test");
let token;
module.exports = class APIUtils {
  constructor(context, payload, orderPayload) {
    this.context = context;
    this.payload = payload;
    this.orderPayload = orderPayload;
  }
  async getToken() {
    const response = await this.context.post(
      "https://rahulshettyacademy.com/api/ecom/auth/login",
      { data: this.payload }
    );
    expect(await response.ok()).toBeTruthy();
    const loginResponseJson = await response.json();
    token = await loginResponseJson.token;

    return token;
  }

  async getOrderID() {
    const order = await this.context.post(
      "https://rahulshettyacademy.com/api/ecom/order/create-order",
      {
        data: this.orderPayload,
        headers: {
          authorization: token,
          "content-type": "application/json",
        },
      }
    );
    expect(await order.ok()).toBeTruthy();

    const orderJson = await order.json();
    const orderID = await orderJson.orders;

    return orderID;
  }
};
