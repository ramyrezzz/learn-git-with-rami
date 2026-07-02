import type { Page, Locator } from '@playwright/test';

/**
 * Page Object for the demo shop's static home page.
 *
 * Owns every selector the home-page specs assert against so tests express
 * intent ("the cart icon is visible") without ever touching the DOM.
 *
 * @example
 * const home = new HomePage(page);
 * await home.goto();
 * await expect(home.searchInput).toBeVisible();
 */
export class HomePage {
  constructor(private readonly page: Page) {}

  // --- Locators (the specs assert against these) -------------------------

  /** The catalogue search box. */
  get searchInput(): Locator {
    return this.page.getByPlaceholder('Search');
  }

  /** The catalogue search submit button. */
  get searchButton(): Locator {
    return this.page.getByRole('button', { name: 'Search' });
  }

  /** The guest greeting shown while no one is logged in. */
  get guestGreeting(): Locator {
    return this.page.getByText('Hello guest!');
  }

  /** The header sign-in control available to guests. */
  get signInButton(): Locator {
    return this.page.locator('button [data-icon=sign-in-alt]');
  }

  /** The header cart icon. */
  get cartIcon(): Locator {
    return this.page.locator('a[href="#/cart"]');
  }

  /** All product cards in the catalogue. */
  get productCards(): Locator {
    return this.page.locator('.card');
  }

  /** The catalogue card for a product, matched by its visible name. */
  productCard(name: string): Locator {
    return this.page.locator('.card', { has: this.page.getByRole('link', { name }) });
  }

  // --- Actions -----------------------------------------------------------

  /** Open the shop's home page. */
  async goto(): Promise<void> {
    await this.page.goto('/');
  }
}
