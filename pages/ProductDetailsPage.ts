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

  /**
   * Add the article with the given name to the basket straight from its card.
   */
  async addProductToCart(name: string): Promise<void> {
    const card = await this.page.locator('.card', { has: this.page.getByRole('link', { name }) });
    await card.locator('.fa-cart-plus').click();
  }

  // --- State (locators the specs assert against) -------------------------

  /** The article's heading, e.g. to confirm we opened the right product. */
  title(name: string): Locator {
    return this.page.getByRole('heading', { name });
  }

  /** Product image with descriptive alt text. */
  image(productName: string): Locator {
    return this.page.locator('img[alt*="' + productName + '"]');
  }

  /** Product description paragraph. */
  description(): Locator {
    return this.page.locator('p').first();
  }

  /** Price element (contains "EUR"). */
  price(): Locator {
    return this.page.locator('*', { hasText: /\d+\.\d{2}\s+EUR/ }).first();
  }

  /** Stock status indicator, e.g. "in stock". */
  stockStatus(): Locator {
    return this.page.locator('*', { hasText: /in stock/i }).first();
  }
}
