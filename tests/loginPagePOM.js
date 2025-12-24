import { test, expect } from "@playwright/test";

class loginPagePOM {
  constructor(page) {
    this.page = page;
    this.email = page.getByPlaceholder("email@example.com");
    this.password = page.getByPlaceholder("enter your passsword");
    this.submit = page.getByRole("button", { name: "Login" });
  }

  async goTo() {
    await this.page.goto("https://rahulshettyacademy.com/client/#/auth/login");
  }

  async login(emailInp, passwordInp) {
    await this.email.fill(emailInp);
    await this.password.fill(passwordInp);
    await this.submit.click();
    await this.page.waitForLoadState("networkidle");
  }
}

module.exports = { loginPagePOM };
