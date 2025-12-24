import { test as base } from "@playwright/test";

exports.customTest = base.test.extend({
  testdata: {
    userName: "balmu@ab1.com",
    passwordInp: "Abinaya@123",
    itemName: "ADIDAS ORIGINAL",
    CVVNo: "123",
    nameoncard: "Abishek",
    searchCountry: "Australia",
  },
});
