import type { Page, Locator } from '@playwright/test';

/**
 * Action-focused Page Object for a single article's details page (#/product/:id).
 *
 * @example
 * const details = new ProductDetailsPage(page);
 * await expect(details.title('Awesome Granite Chips')).toBeVisible();
 * await details.addToCart();
 */
export class ProductDetailsPage {
  constructor(private readonly page: Page) {}

  // --- Locators (private: selectors never leak into tests) ---------------
  private get addToCartButton(): Locator {
    return this.page.locator('button [data-icon=cart-plus]');
  }

  // --- Actions -----------------------------------------------------------

  /** Add the article currently shown to the basket. */
  async addToCart(): Promise<void> {
    await this.addToCartButton.click();
  }

  // --- State (locators the specs assert against) -------------------------

  /** The article's heading, e.g. to confirm we opened the right product. */
  title(name: string): Locator {
    return this.page.getByRole('heading', { name });
  }
}
