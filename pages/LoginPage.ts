import type { Page, Locator } from '@playwright/test';
import type { User } from '@objects/user';

/**
 * Action-focused Page Object for the demo shop's authentication flow.
 *
 * Specs should express intent (login / logout) and never touch selectors.
 * All DOM knowledge lives here so tests stay readable and resilient.
 *
 * @example
 * const loginPage = new LoginPage(page);
 * await loginPage.goto();
 * await loginPage.login(user);
 * await expect(loginPage.greeting(user)).toBeVisible();
 */
export class LoginPage {
  constructor(private readonly page: Page) {}

  // --- Locators (private: selectors never leak into tests) ---------------
  private get signInButton(): Locator {
    return this.page.locator('button [data-icon=sign-in-alt]');
  }

  private get signOutButton(): Locator {
    return this.page.locator('button [data-icon=sign-out-alt]');
  }

  private get usernameInput(): Locator {
    return this.page.getByRole('textbox', { name: 'Username' });
  }

  private get passwordInput(): Locator {
    return this.page.getByRole('textbox', { name: 'Password' });
  }

  private get loginButton(): Locator {
    return this.page.getByRole('button', { name: 'Login' });
  }

  private get errorMessage(): Locator {
    return this.page.locator('.error');
  }

  // --- Actions -----------------------------------------------------------

  /** Open the shop's home page. */
  async goto(): Promise<void> {
    await this.page.goto('/');
  }

  /**
   * Log in as the given user, opening the login form first.
   * Does not assert success — the caller decides what a valid/invalid
   * attempt should look like.
   */
  async login(user: User): Promise<void> {
    await this.signInButton.click();
    await this.usernameInput.fill(user.name);
    await this.passwordInput.fill(user.password);
    await this.loginButton.click();
  }

  /** Log the current user out, returning the shop to the guest state. */
  async logout(): Promise<void> {
    await this.signOutButton.click();
  }

  // --- State (locators the specs assert against) -------------------------

  /** The logged-in greeting for a specific user, e.g. "Hi dino!". */
  greeting(user: User): Locator {
    return this.page.getByText(`Hi ${user.name}!`);
  }

  /** The guest greeting shown while no one is logged in. */
  guestGreeting(): Locator {
    return this.page.getByText('Hello guest!');
  }

  getErrorMessage(): Locator {
    return this.errorMessage;
  }
}
