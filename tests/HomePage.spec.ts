import { test, expect } from '@playwright/test';
import { HomePage } from '@pages/HomePage';

test.describe('Test Home Page', () => {
  let home: HomePage;

  test.beforeEach(async ({ page }) => {
    home = new HomePage(page);
    await home.goto();
  });

  test('Has title Demo shop', async ({ page }) => {
    await expect(page).toHaveTitle('Demo shop');
  });

  test('Has Search input and button displayed', async () => { // Expect the search input and button to be visible.
    await expect(home.searchInput).toBeVisible();
    await expect(home.searchButton).toBeVisible();
  });

  test('Greeting msg is Hello Guest', async () => { // No one is logged in, so the shop shows the guest greeting.
    await expect(home.guestGreeting).toBeVisible();
  });

  test('Sign-in control is available to guests', async () => {
    await expect(home.signInButton).toBeVisible();
  });

  test('Header cart icon is displayed', async () => {
    await expect(home.cartIcon).toBeVisible();
  });

  test('Product catalogue is displayed', async () => { // The catalogue renders at least one product card.
    await expect(home.productCards.first()).toBeVisible();
    expect(await home.productCards.count()).toBeGreaterThan(0);
  });

  test('A known product is listed in the catalogue', async () => {
    await expect(home.productCard('Awesome Granite Chips')).toBeVisible();
  });

  test('Header cart icon is displayed even after searching for a product', async () => {
    await home.searchButton.click();
    await expect(home.cartIcon).toBeVisible();
  });
});
