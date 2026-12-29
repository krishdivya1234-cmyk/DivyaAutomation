/*import { test } from '@playwright/test';

test('Testing', async ({ page }) => {
  await page.goto('https://skyvueqa.skywardins.tech/splash');
});*/

import { test, expect } from '@playwright/test';
 
/*test('Get User', async ({ request }) => {
  //await page.goto('https://playwright.dev/');
   const response = await request.get('https://reqres.in/api/users');
   console.log(await response.json());
   expect(response.status()).toBe(200);
});*/
/*test('Create User', async ({ request }) => {
  const response = await request.post('https://reqres.in/api/users', {
 
  data: {
    "first_name" : "Raj",
    "last_name" : "trainer",  
    "email":"divya.wong@reqres.in",    
    "avatar":"https://reqres.in/img/faces/3-image.jpg"
    }
  });
  console.log(await response.json());
  expect(response.status()).toBe(201);
  var result = await response.json();
 // userId = result.id;
 
});*/

/*test('Update User', async ({ request }) => {
  const response = await request.put('https://reqres.in/api/users/'+3, {
    data : {
      "first_name" : "Raj",
      "last_name" : "Engineer",    

    }
    });
  console.log(await response.json());
  expect(response.status()).toBe(200);
});*/
/*
test.only('Upload Multiple Files', async ({ page }) => {
await page.goto('https://sdetqa.vercel.app/autoplay');
const multpleFileInput = await page.locator('#multipleFilesInput');
const uploadMultipleButton = await page.getByRole('button', {name:'Upload Multiple Files'});
const uploadStatus = page.locator('#multipleFilesInput');
 
await multpleFileInput.setInputFiles(["C:/Users/Ramya/OneDrive/Desktop/AM PM/Car_data.csv", "C:/Users/Ramya/OneDrive/Desktop/AM PM/Car_fields_and_relationship.docx"]);
await uploadMultipleButton.click();
 
await expect(uploadStatus).toContainText(/Car_data.csv/);
await expect(uploadStatus).toContainText(/Car_fields_and_relationship.docx/);
await page.pause();
});*/
/*test.describe.configure({mode: 'parallel'});
test('has title google report', async ({ page }) => {
  await page.goto('https://www.google.com');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle('Google');
});*/


test('has title gmail report', async ({ page }) => {
  await page.goto('https://www.gmail.com');

  // Expect a title "to contain" a substring.
  //await expect(page).toHaveTitle('Googlee');
});

 
