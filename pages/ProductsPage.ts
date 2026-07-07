import type { Page, Locator } from '@playwright/test';

/**
 * Action-focused Page Object for the shop's product catalogue (the home page).
 *
 * Lets specs search for an article, open its details, add it to the basket
 * and read the basket badge — all without touching selectors.
 *
 * @example
 * const products = new ProductsPage(page);
 * await products.goto();
 * await products.search('Granite');
 * await products.openProduct('Awesome Granite Chips');
 */
export class ProductsPage {
  constructor(private readonly page: Page) {}

  // --- Locators (private: selectors never leak into tests) ---------------
  private get searchInput(): Locator {
    return this.page.getByPlaceholder('Search');
  }

  private get searchButton(): Locator {
    return this.page.getByRole('button', { name: 'Search' });
  }

  private get cartIcon(): Locator {
    return this.page.locator('a[href="#/cart"]');
  }

  private get cartBadge(): Locator {
    return this.page.locator("a[href='#/cart'] .shopping_cart_badge");
  }

  private get wishlistBadge(): Locator {
    return this.page.locator("a[href='#/wishlist'] .shopping_cart_badge");
  }

  /** The catalogue card for a product, matched by its visible name. */
  private card(name: string): Locator {
    return this.page.locator('.card', { has: this.page.getByRole('link', { name }) });
  }

  // --- Actions -----------------------------------------------------------

  /** Open the shop's product catalogue. */
  async goto(): Promise<void> {
    await this.page.goto('/');
  }

  /** Filter the catalogue down to articles matching the given term. */
  async search(term: string): Promise<void> {
    await this.searchInput.fill(term);
    await this.searchButton.click();
  }

  /** Open the details page of the article with the given name. */
  async openProduct(name: string): Promise<void> {
    await this.card(name).getByRole('link', { name }).click();
  }

  /** Add the article with the given name to the basket straight from its card. */
  async addToCart(name: string): Promise<void> {
    await this.card(name).locator('button [data-icon=cart-plus]').click();
  }

  /** Navigate to the basket via the header cart icon. */
  async openCart(): Promise<void> {
    await this.cartIcon.click();
  }

  // --- State (locators the specs assert against) -------------------------

  /** The card of a specific article, e.g. to assert it is listed. */
  productCard(name: string): Locator {
    return this.card(name);
  }

  /** The basket counter badge shown on the header cart icon. */
  basketCount(): Locator {
    return this.cartBadge;
  }
}
