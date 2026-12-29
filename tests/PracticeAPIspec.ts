import { test, expect } from '@playwright/test';

/*test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});*/


test('GET test parameters', async ({ request }) => {
  const response = await request.get('https://restful-booker.herokuapp.com', {
    params: {
    firstname : "Jim1",
    lastname : "Brown1",
    },
  });

  expect(response.status()).toBe(200);

  const todos = await response.json();
  expect(Array.isArray(todos)).toBeTruthy();
  expect(todos.length).toBeGreaterThan(0);

  // Verify every returned item matches our filter
  for (const todo of todos) {
    expect(todo.firstname).toBe(1);
    expect(todo.lastname).toBe(false);
  }
});

test('get values from JSON response', async ({ request }) => {
  // 1. Send the GET request
  const response = await request.get('https://restful-booker.herokuapp.com');
  
  // 2. Verify the request succeeded
  expect(response.ok()).toBeTruthy();

  // 3. Parse the JSON body
  const data = await response.json();

  // 4. Access specific values
  const firstname1 = data.firstname;
  const lastname = data.lastname; // Accessing nested properties

  console.log(`Name: ${firstname1}, City: ${firstname1}`);
  expect(firstname1).toBe('Leanne Graham');
});


