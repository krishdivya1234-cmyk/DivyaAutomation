//import { test, expect } from '@playwright/test';
/*import fs from 'fs';
 
function readJson(filePath: string) {
    return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
}
 
const BASE_URL = "https://restful-booker.herokuapp.com";
 
test('Create booking', async ({ request }) => {
  //await page.goto('https://playwright.dev/');
 
  const createBookingData = readJson("./postrequest.json");
  const createResponse = await request.post(`${BASE_URL}/booking`, {data: createBookingData});
});*/

import { test } from '@playwright/test';

test('has title', async ({ page }) => {
 console.log("new Spec");
});