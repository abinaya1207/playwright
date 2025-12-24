const exceljs = require("exceljs");
const { test, expect } = require("@playwright/test");

let cellValue = { row: -1, column: -1 };
async function excelDemo(searchText, replaceText, updateCell, filePath) {
  const workbook = new exceljs.Workbook();
  await workbook.xlsx.readFile(filePath);
  const worksheet = workbook.getWorksheet("Sheet1");
  cellValue = await readExcel(worksheet, searchText);
  console.log(cellValue);
  const cell = worksheet.getCell(
    cellValue.row,
    cellValue.column + updateCell.column
  );
  cell.value = replaceText;
  await writeExcel(workbook, filePath);
}

async function readExcel(worksheet, searchText) {
  await worksheet.eachRow(async (row, rowNumber) => {
    await row.eachCell((cell, colNum) => {
      if (cell.value === searchText) {
        cellValue.row = rowNumber;
        cellValue.column = colNum;
      }
    });
  });
  return cellValue;
}

async function writeExcel(workbook, filePath) {
  await workbook.xlsx.writeFile(filePath);
}

test(" @web Upload Download file", async ({ page }) => {
  const path = "/Users/abishekamstrong/work/abi/playwright/download.xlsx";
  const searchText = "Kivi";
  const replaceText = "450";
  await page.goto("https://rahulshettyacademy.com/upload-download-test/");

  const waitDownload = page.waitForEvent("download");
  await page.locator("#downloadButton").click();
  const download = await waitDownload;
  await download.saveAs(path);
  await excelDemo(searchText, replaceText, { row: 0, column: 2 }, path);
  await excelDemo("Apple", "Green", { row: 0, column: 1 }, path);

  await page.locator("#fileinput").click();
  await page.locator("#fileinput").setInputFiles(path);
  const desiredRow = await page
    .getByRole("row")
    .filter({ has: page.getByText(searchText) });
  await expect(desiredRow.locator("#cell-4-undefined")).toContainText(
    replaceText
  );
});
