import { test, expect, Page, BrowserContext } from '@playwright/test';
import * as allure from 'allure-js-commons';
import { LoginPage } from '@pages/LoginPage';
import { validUsers, invalidUsers, lockedUsers } from '@data/users';

test.describe('User Login - valid credentials', () => {
  let context: BrowserContext;
  let loginPage: LoginPage;
  let page: Page;

  // SET UP: a brand-new, isolated session before each test.
  test.beforeEach(async ({ browser }) => {
    context = await browser.newContext();
    page = await context.newPage();
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  // TEAR DOWN: dispose of the session after each test.
  test.afterEach(async () => {
    await context.close();
  });

  for (const user of validUsers) {
    test(`succeeds for ${user.name}`, async () => {
      await loginPage.login(user);
      await loginPage.verifyLogin(user);
    });
  }
});

test.describe('User Login - invalid credentials', () => {
  let context: BrowserContext;
  let page: Page;
  let loginPage: LoginPage;

  test.beforeEach(async ({ browser }) => {
    context = await browser.newContext();
    page = await context.newPage();
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test.afterEach(async () => {
    await context.close();
  });

  for (const user of invalidUsers) {
    test(`fails for ${user.name}`, async () => {
      await loginPage.login(user);
      // A failed login must never reach the logged-in greeting.
      await expect(loginPage.greeting(user)).toBeHidden();
      // The app stays in the guest state.
      await expect(loginPage.guestGreeting()).toBeVisible();
      await expect(loginPage.getErrorMessage()).toBeVisible();
    });
  }
});

test.describe('User Login - Locked Account', () => {
  let context: BrowserContext;
  let page: Page;
  let loginPage: LoginPage;

  test.beforeEach(async ({ browser }) => {
    context = await browser.newContext();
    page = await context.newPage();
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test.afterEach(async () => {
    await context.close();
  });

  for (const user of lockedUsers) {
    test(`fails for ${user.name}`, async () => {
      await loginPage.login(user);
      // A failed login must never reach the logged-in greeting.
      await expect(loginPage.greeting(user)).toBeHidden();
      // The app stays in the guest state.
      await expect(loginPage.guestGreeting()).toBeVisible();
      await expect(loginPage.getErrorMessage()).toBeVisible();
      await expect(loginPage.getErrorMessage()).toHaveText('The user has been locked out.');
    });
  }
});
