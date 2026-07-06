import { test, expect } from '@playwright/test';

test('Has correct Title', async ({ page }) => {
  await page.goto('/#/product/1');
  await expect(page.getByText('Awesome Granite Chips')).toBeVisible();
});
