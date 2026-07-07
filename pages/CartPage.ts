import type { Page, Locator } from '@playwright/test';

/**
 * Action-focused Page Object for the basket (#/cart).
 *
 * @example
 * const cart = new CartPage(page);
 * await expect(cart.lineItem('Awesome Granite Chips')).toBeVisible();
 * await cart.checkout();
 */
export class CartPage {
  constructor(private readonly page: Page) {}

  // --- Locators (private: selectors never leak into tests) ---------------
  private get checkoutButton(): Locator {
    return this.page.getByRole('link', { name: 'Checkout' });
  }

  // --- Actions -----------------------------------------------------------

  /** Open the basket directly. */
  async goto(): Promise<void> {
    await this.page.goto('/#/cart');
  }

  /** Proceed from the basket to the "Your information" checkout step. */
  async checkout(): Promise<void> {
    await this.checkoutButton.click();
  }

  // --- State (locators the specs assert against) -------------------------

  /** The basket line for a given article, matched by its name link. */
  lineItem(name: string): Locator {
    this.page.getByRole('link', { name });


    return this.page.getByRole('link', { name });
  }

  addToCartSuggestion(): Locator {
    return this.page.getByText('How about adding some products in your cart?');
  }

  async removeItem(name: string): Promise<void> {
    await this.page.locator('.row', { has: this.page.getByRole('link', { name }) }).locator('button .fa-trash').click();  
  }
}
