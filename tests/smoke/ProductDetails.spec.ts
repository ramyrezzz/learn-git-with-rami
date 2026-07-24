import { test, expect } from '@playwright/test';
import { ProductDetailsPage } from '@pages/ProductDetailsPage';
import { ProductsPage } from '@pages/ProductsPage';

const PRODUCT_NAME = 'Awesome Granite Chips';

test.describe('ProductDetailsPage', () => {
  test('BR-1: displays product image with alt text including product name', async ({ page }) => {
    await page.goto('/#/product/1');
    const details = new ProductDetailsPage(page);
    await expect(details.image(PRODUCT_NAME)).toBeVisible();
  });

  test('BR-2: displays non-empty description paragraph', async ({ page }) => {
    await page.goto('/#/product/1');
    const details = new ProductDetailsPage(page);
    const desc = details.description();
    await expect(desc).toBeVisible();
    await expect(desc).not.toHaveText('');
  });

  test('BR-3: displays price in EUR format', async ({ page }) => {
    await page.goto('/#/product/1');
    const details = new ProductDetailsPage(page);
    const priceText = await details.price().textContent();
    expect(priceText).toMatch(/\d+\.\d{2}\s+EUR/);
  });

  test('BR-4: displays stock status indicator', async ({ page }) => {
    await page.goto('/#/product/1');
    const details = new ProductDetailsPage(page);
    await expect(details.stockStatus()).toBeVisible();
  });

  test('BR-5: adding product to cart increments basket badge by 1', async ({ page }) => {
    await page.goto('/');
    const products = new ProductsPage(page);

    // Get initial badge count (or 0 if badge doesn't exist yet)
    const initialBadgeText = await products.basketCount().textContent({ timeout: 500 }).catch(() => null);
    const initialCount = initialBadgeText ? parseInt(initialBadgeText, 10) : 0;

    // Navigate to product details
    await page.goto('/#/product/1');
    const details = new ProductDetailsPage(page);

    // Add to cart
    await details.addToCart();

    // Verify badge incremented
    const updatedBadgeText = await products.basketCount().textContent();
    const updatedCount = updatedBadgeText ? parseInt(updatedBadgeText, 10) : 0;
    expect(updatedCount).toBe(initialCount + 1);
  });

  test('Has correct Title', async ({ page }) => {
    await page.goto('/#/product/1');
    const details = new ProductDetailsPage(page);
    await expect(details.title(PRODUCT_NAME)).toBeVisible();
  });
});
