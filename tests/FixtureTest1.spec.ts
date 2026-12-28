import { test } from '@playwright/test';

/*test('testing browser fixtures', async ({ browser }) => {
  //await page.goto('https://playwright.dev/');
const context=await browser.newContext();
const page=context.newPage();
await page.goto('https://www.google.com/');
  // Expect a title "to contain" a substring.
//  await expect(page).toHaveTitle(/Playwright/);
});

test('testing page fixtures', async ({ page }) => {
  //await page.goto('https://playwright.dev/');
//const context=await browser.newContext();
//const page=context.newPage();
await page.goto('https://www.google.com/');
  // Expect a title "to contain" a substring.
//  await expect(page).toHaveTitle(/Playwright/);
});*/


test('testing request fixtures', async ({ page }) => {
  //await page.goto('https://playwright.dev/');
//const context=await browser.newContext();
//const page=context.newPage();
await page.goto('https://www.google.com/');
  // Expect a title "to contain" a substring.
//  await expect(page).toHaveTitle(/Playwright/);
});
