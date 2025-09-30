import { test, expect } from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage';
import { CartPage } from '../src/pages/CartPage';

test.describe('Cart - Positive & Negative Tests', () => {

  //positive scenario
  test('Positive: add item to cart and go to checkout', async ({ page }) => {
    const login = new LoginPage(page);
    const cart = new CartPage(page);

    // Login
    await login.goto();
    await login.login('standard_user', 'secret_sauce');

    // Add one item to the cart
    await cart.addItemByTestId('add-to-cart-sauce-labs-backpack');

    // Open the cart
    await cart.openCart();

    // Go to the checkout
    await cart.proceedToCheckout();

    // Check URL to confirm navigation to the checkout
    await expect(page).toHaveURL(/checkout-step-one/);
  });

  //positive scenario
  test('Negative: cannot checkout with empty cart', async ({ page }) => {
    const login = new LoginPage(page);
    const cart = new CartPage(page);

    // Login
    await login.goto();
    await login.login('standard_user', 'secret_sauce');

    // Open the cart without adding items
    await cart.openCart();

    // Checkout button should be dissable
    const checkoutCount = await page.locator('[data-test="checkout"]').count();
    expect(checkoutCount).toBe(0);
  });
});
