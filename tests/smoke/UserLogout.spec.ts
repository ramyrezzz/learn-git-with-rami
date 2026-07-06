import { test, expect, Page, BrowserContext } from '@playwright/test';
import { LoginPage } from '@pages/LoginPage';
import { validUsers } from '@data/users';

const user = validUsers[0];
if (!user) throw new Error('validUsers fixture is empty — a logged-in user is required.');

test.describe('User Logout', () => {
  let context: BrowserContext;
  let page: Page;
  let loginPage: LoginPage;

  // SET UP: a brand-new session, already logged in, before each test.
  test.beforeEach(async ({ browser }) => {
    context = await browser.newContext();
    page = await context.newPage();
    loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(user);
    // Guard: the test is only meaningful once we're actually logged in.
    await expect(loginPage.greeting(user)).toBeVisible();
  });

  // TEAR DOWN: dispose of the session after each test.
  test.afterEach(async () => {
    await context.close();
  });

  test(`returns the shop to the guest state for ${user.name}`, async () => {
    await loginPage.logout();
    // The logged-in greeting must be gone...
    await expect(loginPage.greeting(user)).toBeHidden();
    // ...and the guest state restored.
    await expect(loginPage.guestGreeting()).toBeVisible();
  });
});
