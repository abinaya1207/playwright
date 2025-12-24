//https://rahulshettyacademy.com/client/#/auth/login
const { test, expect } = require("@playwright/test");

test("assignment", async ({ page }) => {
  const firstName = page.locator("#firstName");
  const lastName = page.locator("[type='lastName']");
  const email = page.getByPlaceholder("email@example.com");
  const phNum = page.locator("#userMobile");
  const password = page.locator("#userPassword");
  const confirmPassword = page.locator("#confirmPassword");
  const submit = page.locator("[type='submit']");
  const items = page.locator(".card-body h5 ");
  const successMsg = await page.locator("h1.headcolor ");
  const checkBox = page.locator("[type='checkbox']");

  await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
  await page.getByText("Register here").click();
  await firstName.fill("abinaya");
  await lastName.fill("balmu");
  await email.fill("balmu006@ab.com");
  await password.fill("Abinaya@123");
  await confirmPassword.fill("Abinaya@123");
  await phNum.fill("1234567890");
  await checkBox.check();
  await submit.click();
  // expect(page.getByText("Account Created Successfully")).toBeVisible();
  //await page.waitForLoadState("networkidle");
  await successMsg.waitFor();
  if (await successMsg.isVisible()) {
    await page.screenshot({ path: "screenshot.png" });
    await page.getByText("Login").click();
    await email.fill("balmu@ab1.com");
    await password.fill("Abinaya@123");
    await submit.click();
  } else {
    console.log(await page.locator("[role='alert']").textContent());
  }
});

test("assignment1", async ({ page }) => {
  const email = page.getByPlaceholder("email@example.com");
  const password = page.locator("#userPassword");
  const submit = page.locator("[type='submit']");
  const itemLocator = page.locator(".card-body");
  const productName = "ZARA COAT 3";
  const cartCountLabel = page.locator(".btn-custom label");
  const cartCountList = page.locator(".cart li h3");
  const emailInp = "balmu@ab1.com";
  const orderHistoryButton = page.locator("td label");
  const orderRow = page.locator("tbody tr");
  const orderIdRow = page.locator("[scope='row']");
  let temp = 0;

  await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
  await email.fill(emailInp);
  await password.fill("Abinaya@123");
  await submit.click();
  await page.waitForLoadState("networkidle");
  //await page.pause();
  //await page.locator(".container").waitFor();
  const count = await itemLocator.locator("b").count();
  for (let i = 0; i < count; i++) {
    console.log(await itemLocator.locator("b").nth(i).textContent());
    if ((await itemLocator.locator("b").nth(i).textContent()) === productName) {
      await page.locator('button:has-text(" Add To Cart")').nth(i).click();
      break;
    } else {
      console.log("product not found");
    }
  }

  await cartCountLabel.waitFor();
  await cartCountLabel.click();
  await page.locator(".cart").first().waitFor();
  const cartCount = await cartCountList.count();
  for (let i = 0; i < cartCount; i++) {
    expect(await cartCountList.nth(i).isVisible()).toBeTruthy();
    break;
  }
  await page.locator("button:has-text('Checkout')").click();
  await page.locator(".title:has-text('CVV Code ')+input").fill("123");
  await page.locator(".title:has-text('Name on Card ')+input").fill("Abishek");
  console.log(await page.locator(".details__user label").textContent());
  expect(
    await page.locator(".details__user label").textContent()
  ).toStrictEqual(emailInp);
  await page
    .locator("[placeholder='Select Country']")
    .pressSequentially("ind", { delay: 150 });
  await page.locator(".list-group span:text-is(' India')").click();
  await page.locator("text='Place Order '").click();
  const orderMsg = await page.locator(".hero-primary").textContent();
  expect(orderMsg).toContain(" Thankyou for the order. ");
  const orderIds = await orderHistoryButton.allTextContents();
  const filteredOrderIds = orderIds.filter(
    (item) => !item.includes("Orders History Page")
  );
  const cleanedOrderIds = filteredOrderIds.map((item) =>
    item.trim().split("|").join("")
  );
  await orderHistoryButton.first().click();
  await orderIdRow.first().waitFor();
  const orderIdHistory = await orderIdRow.allTextContents();

  for (let i = 0; i < orderIdHistory.length; i++) {
    for (let j = 0; j < cleanedOrderIds.length; j++) {
      if (cleanedOrderIds[j].trim() === orderIdHistory[i].trim()) {
        temp++;
        await orderRow.nth(i).locator("button[tabindex='0']").click();
        expect(cleanedOrderIds[j]).toContain(
          await page.locator(".col-text").first().textContent()
        );
        await page.getByText(" View Orders ").click();
        //button[tabindex='0']
      }
    }
  }
  expect(temp).toEqual(cleanedOrderIds.length);

  //68a961459320a140fe1ca57a
  //68a961719320a140fe1ca57c
});

test("Optimizing assignment", async ({ page }) => {
  const email = page.getByPlaceholder("email@example.com");
  const password = page.getByPlaceholder("enter your passsword");
  const submit = page.getByRole("button", { name: "Login" });
  const cartCountLabel = page.locator(".btn-custom label");
  const cartCountList = page.locator(".cart li h3");
  const emailInp = "balmu@ab1.com";
  const orderHistoryButton = page.locator("td label");
  const orderRow = page.locator("tbody tr");
  const orderIdRow = page.locator("[scope='row']");
  let temp = 0;

  await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
  await email.fill(emailInp);
  await password.fill("Abinaya@123");
  await submit.click();
  await page.waitForLoadState("networkidle");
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
  // const count = await itemLocator.locator("b").count();
  // for (let i = 0; i < count; i++) {
  //   console.log(await itemLocator.locator("b").nth(i).textContent());
  //   if ((await itemLocator.locator("b").nth(i).textContent()) === productName) {
  //     await page.locator('button:has-text(" Add To Cart")').nth(i).click();
  //     break;
  //   } else {
  //     console.log("product not found");
  //   }
  // }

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
