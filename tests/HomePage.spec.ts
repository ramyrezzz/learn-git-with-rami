import { test, expect } from '@playwright/test';

test('Has title Demo shop', async ({ page }) => {
  await page.goto('https://fasttrackit-test.netlify.app/');
  await expect(page).toHaveTitle('Demo shop');
});

test('Has Search input and button displayed', async ({ page }) => {
  await page.goto('https://fasttrackit-test.netlify.app/');

  // Expect the search input and button to be visible.
  await expect(page.getByPlaceholder('Search')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Search' })).toBeVisible();
});

test('Greeting msg is Hello Guest', async ({ page }) => {
  await page.goto('https://fasttrackit-test.netlify.app/');

  // Expect the greeting message to be visible and have the correct text.
  await expect(page.getByText('Hello guest!')).toBeVisible();
});
