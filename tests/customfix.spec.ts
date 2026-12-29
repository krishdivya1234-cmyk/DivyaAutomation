//import { test as base, page} from '@playwright/test';

/*test('testing custom fixture', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
  //await expect(page).toHaveTitle(/Playwright/);
});*/

/*//create type of fixture
type loggeduser = {loggedInuser:page}
base.extend<loggeduser> {
  loggedInuser:sync({page,use}) ->){
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await page.getb
  }
}*/
import { test } from '@playwright/test';

test('has title', async ({ page }) => {
 console.log("new custom fix");
});