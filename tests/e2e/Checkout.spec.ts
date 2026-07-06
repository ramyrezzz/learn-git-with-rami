import { test, expect, Page, BrowserContext } from '@playwright/test';
import { LoginPage } from '@pages/LoginPage';
import { ProductsPage } from '@pages/ProductsPage';
import { ProductDetailsPage } from '@pages/ProductDetailsPage';
import { CartPage } from '@pages/CartPage';
import { CheckoutPage } from '@pages/CheckoutPage';
import { validUsers } from '@data/users';
import { defaultCheckoutInfo } from '@data/checkout';

const user = validUsers[0];
if (!user) throw new Error('validUsers fixture is empty — a logged-in user is required.');

// The article the shopper hunts down, adds to the basket and buys.
const ARTICLE = 'Awesome Granite Chips';

test.describe('Checkout - end to end', () => {
  let context: BrowserContext;
  let page: Page;
  let loginPage: LoginPage;
  let productsPage: ProductsPage;
  let productDetailsPage: ProductDetailsPage;
  let cartPage: CartPage;
  let checkoutPage: CheckoutPage;

  // SET UP: a brand-new, isolated session before each test.
  test.beforeEach(async ({ browser }) => {
    context = await browser.newContext();
    page = await context.newPage();
    loginPage = new LoginPage(page);
    productsPage = new ProductsPage(page);
    productDetailsPage = new ProductDetailsPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);
  });

  // TEAR DOWN: dispose of the session after each test.
  test.afterEach(async () => {
    await context.close();
  });

  test(`${user.name} logs in, finds an article, adds it to the basket and completes checkout`, async () => {
    // 1. Log in.
    await loginPage.goto();
    await loginPage.login(user);
    await expect(loginPage.greeting(user)).toBeVisible();

    // 2. Find the article and open its details.
    await productsPage.search('Granite');
    await expect(productsPage.productCard(ARTICLE)).toBeVisible();
    await productsPage.openProduct(ARTICLE);
    await expect(productDetailsPage.title(ARTICLE)).toBeVisible();

    // 3. Add it to the basket — the header badge reflects the addition.
    await productDetailsPage.addToCart();
    await expect(productsPage.basketCount()).toHaveText('1');

    // 4. Review the basket.
    await productsPage.openCart();
    await expect(cartPage.lineItem(ARTICLE)).toBeVisible();
    await cartPage.checkout();

    // 5. Provide buyer details and finalise the order.
    await checkoutPage.fillInformation(defaultCheckoutInfo);
    await checkoutPage.continueToSummary();
    await checkoutPage.completeOrder();

    // 6. The order is confirmed.
    await expect(checkoutPage.confirmation()).toBeVisible();
  });
});
