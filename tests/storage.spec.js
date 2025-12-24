import { test, expect, request } from "@playwright/test";
let webContext;
test.beforeAll(async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();
  const email = page.getByPlaceholder("email@example.com");
  const password = page.getByPlaceholder("enter your passsword");
  const submit = page.getByRole("button", { name: "Login" });

  await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
  await email.fill("balmu@ab1.com");
  await password.fill("Abinaya@123");
  await submit.click();
  await page.waitForLoadState("networkidle");
  //state.json will be stored under test results folder
  await context.storageState({ path: "State.json" });
  webContext = await browser.newContext({ storageState: "state.json" });
});

test("Optimizing assignment", async () => {
  const page = await webContext.newPage();
  const cartCountLabel = page.locator(".btn-custom label");
  const cartCountList = page.locator(".cart li h3");
  const emailInp = "balmu@ab1.com";
  const orderHistoryButton = page.locator("td label");
  const orderRow = page.locator("tbody tr");
  const orderIdRow = page.locator("[scope='row']");
  let temp = 0;
  await page.goto("https://rahulshettyacademy.com/client/#/auth/login");

  await page
    .locator(".card-body")
    .filter({ hasText: "ZARA COAT 3" })
    .getByRole("button", { name: "Add To Cart" })
    .click();
  await page
    .locator(".card-body")
    .filter({ hasText: "ADIDAS ORIGINAL" })
    .getByRole("button", { name: "Add To Cart" })
    .click();

  await cartCountLabel.waitFor();
  await cartCountLabel.click();
  await page.locator(".cart").first().waitFor();
  await expect(page.getByText("ZARA COAT 3")).toBeVisible();
  await page.getByRole("button", { name: "Checkout" }).click();
  await page.locator(".title:has-text('CVV Code ')+input").fill("123");
  await page.locator(".title:has-text('Name on Card ')+input").fill("Abishek");
  expect(
    await page.locator(".details__user label").textContent()
  ).toStrictEqual(emailInp);
  await page
    .locator("[placeholder='Select Country']")
    .pressSequentially("ind", { delay: 150 });
  await page
    .getByRole("button")
    .filter({ has: page.locator("text='India'") })
    .click();
  await page.getByText("PLACE ORDER").click();
  await expect(page.getByText("THANKYOU FOR THE ORDER")).toBeVisible();
  const orderIds = (await orderHistoryButton.allTextContents())
    .filter((item) => !item.includes("Orders History Page"))
    .map((item) => item.trim().split("|").join(""));
  await page.getByText("Orders History Page").click();
  await orderIdRow.first().waitFor();
  const orderHistoryIds = await orderIdRow.allTextContents();
  expect(
    orderIds.every((item) => orderHistoryIds.includes(item.trim()))
  ).toBeTruthy();
  for (const item of orderIds) {
    try {
      // const row = page
      //   .locator("tr.ng-star-inserted")
      //   .filter({ hasText: item.trim() });
      // await row.scrollIntoViewIfNeeded();
      // await page.waitForTimeout(200); // wait minor animation
      // await row.getByRole("button", { name: "View" }).click({ force: true });
      await page
        .locator("tr.ng-star-inserted")
        .filter({ hasText: item.trim() })
        .getByRole("button", { name: "View" })
        .click({ force: true });
    } catch (err) {
      console.log(err);
    }

    // await page
    //   .locator("tr.ng-star-inserted")
    //   .filter({ hasText: item.trim() })
    //   .getByRole("button", { name: "View" })
    //   .click({ force: true });
    await page.pause();
    await expect(page.getByText(item)).toBeVisible();
    await page.getByText(" View Orders ").click();
  }
  //68a961459320a140fe1ca57a
  //68a961719320a140fe1ca57c
});
