import { test, expect } from '@playwright/test';
import * as allure from 'allure-js-commons';
import { Severity } from 'allure-js-commons';
import { HomePage } from '@pages/HomePage';

test.describe('Test Home Page', () => {
  let home: HomePage;

  test.beforeEach(async ({ page }) => {
    await allure.epic('Storefront');
    await allure.feature('Home Page');

    home = new HomePage(page);
    await allure.step('Navigate to the home page', () => home.goto());
  });

  test('Has title Demo shop', async ({ page }) => {
    await allure.story('Page metadata');
    await allure.severity(Severity.MINOR);

    await expect(page).toHaveTitle('Demo shop');
  });

  test('Has Search input and button displayed', async () => {
    await allure.story('Catalogue search');
    await allure.severity(Severity.NORMAL);
    await allure.description('Expect the search input and button to be visible.');

    await expect(home.searchInput).toBeVisible();
    await expect(home.searchButton).toBeVisible();
  });

  test('Greeting msg is Hello Guest', async () => {
    await allure.story('Guest session');
    await allure.severity(Severity.NORMAL);
    await allure.description('No one is logged in, so the shop shows the guest greeting.');

    await expect(home.guestGreeting).toBeVisible();
  });

  test('Sign-in control is available to guests', async () => {
    await allure.story('Guest session');
    await allure.severity(Severity.NORMAL);

    await expect(home.signInButton).toBeVisible();
  });

  test('Header cart icon is displayed', async () => {
    await allure.story('Cart');
    await allure.severity(Severity.CRITICAL);

    await expect(home.cartIcon).toBeVisible();
  });

  test('Product catalogue is displayed', async () => {
    await allure.story('Catalogue search');
    await allure.severity(Severity.CRITICAL);
    await allure.description('The catalogue renders at least one product card.');

    await allure.step('At least one product card is visible', () => expect(home.productCards.first()).toBeVisible());
    await allure.step('Product card count is greater than zero', async () => {
      expect(await home.productCards.count()).toBeGreaterThan(0);
    });
  });

  test('A known product is listed in the catalogue', async () => {
    await allure.story('Catalogue search');
    await allure.severity(Severity.NORMAL);

    await expect(home.productCard('Awesome Granite Chips')).toBeVisible();
  });

  test('Header cart icon is displayed even after searching for a product', async () => {
    await allure.story('Cart');
    await allure.severity(Severity.NORMAL);

    await allure.step('Submit a search', () => home.searchButton.click());
    await allure.step('Cart icon remains visible', () => expect(home.cartIcon).toBeVisible());
  });
});
