import { test, expect } from '@playwright/test';

/*test('has title', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Playwright/);
});*/


test('GET todos filtered by query parameters', async ({ request }) => {
  const response = await request.get('https://typicode.com', {
    params: {
      userId: 1,
      completed: false,
    },
  });

  expect(response.status()).toBe(200);

  const todos = await response.json();
  expect(Array.isArray(todos)).toBeTruthy();
  expect(todos.length).toBeGreaterThan(0);

  // Verify every returned item matches our filter
  for (const todo of todos) {
    expect(todo.userId).toBe(1);
    expect(todo.completed).toBe(false);
  }
});

