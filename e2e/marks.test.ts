import { test, expect } from "@playwright/test";
import { Examples, getTestUrl, addFontStyles } from "./utils";

test.beforeEach(async ({ page }) => {
  await page.goto(getTestUrl(Examples.MARKS));
  await page.waitForSelector("[data-storyloaded]");
  await addFontStyles(page);
  await page.waitForSelector('div[role="slider"]');
});

test("marks are placed", async ({ page }) => {
  await expect(page).toHaveScreenshot();
});

test("marks can be enabled after mounting", async ({ page }) => {
  await page.goto(getTestUrl(Examples.DYNAMIC_MARKS));
  const marks = page.locator("[data-range-mark]");
  const toggle = page.getByRole("button", { name: "Toggle marks" });

  await expect(marks).toHaveCount(0);
  await toggle.click();
  await expect(marks).toHaveCount(101);
  await toggle.click();
  await expect(marks).toHaveCount(0);
  await toggle.click();
  await expect(marks).toHaveCount(101);
});
