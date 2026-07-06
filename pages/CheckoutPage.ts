import type { Page, Locator } from '@playwright/test';
import type { CheckoutInfo } from '@objects/checkout';

/**
 * Action-focused Page Object for the three-step checkout:
 * "Your information" (#/checkout-info) -> "Order summary" (#/checkout-summary)
 * -> "Order complete" (#/checkout-complete).
 *
 * @example
 * const checkout = new CheckoutPage(page);
 * await checkout.fillInformation(defaultCheckoutInfo);
 * await checkout.continueToSummary();
 * await checkout.completeOrder();
 * await expect(checkout.confirmation()).toBeVisible();
 */
export class CheckoutPage {
  constructor(private readonly page: Page) {}

  // --- Locators (private: selectors never leak into tests) ---------------
  private get firstNameInput(): Locator {
    return this.page.locator('#first-name');
  }

  private get lastNameInput(): Locator {
    return this.page.locator('#last-name');
  }

  private get addressInput(): Locator {
    return this.page.locator('#address');
  }

  private get continueButton(): Locator {
    return this.page.getByRole('button', { name: 'Continue checkout' });
  }

  private get completeOrderButton(): Locator {
    return this.page.getByRole('link', { name: 'Complete your order' });
  }

  // --- Actions -----------------------------------------------------------

  /** Fill in the buyer's details on the "Your information" step. */
  async fillInformation(info: CheckoutInfo): Promise<void> {
    await this.firstNameInput.fill(info.firstName);
    await this.lastNameInput.fill(info.lastName);
    await this.addressInput.fill(info.address);
  }

  /** Move from "Your information" to the "Order summary" step. */
  async continueToSummary(): Promise<void> {
    await this.continueButton.click();
  }

  /** Place the order from the "Order summary" step. */
  async completeOrder(): Promise<void> {
    await this.completeOrderButton.click();
  }

  // --- State (locators the specs assert against) -------------------------

  /** The confirmation shown once the order has been placed. */
  confirmation(): Locator {
    return this.page.getByText('Thank you for your order!');
  }
}
