import { test, expect } from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage';
import { CartPage } from '../src/pages/CartPage';
import { CheckoutPage } from '../src/pages/CheckoutPage';

test.describe('Checkout - positive and incomplete checkout validation', () => {

  //positive scenario
  test('Positive: complete checkout successfully', async ({ page }) => {
    const login = new LoginPage(page);
    const cart = new CartPage(page);
    const checkout = new CheckoutPage(page);

    // Login
    await login.goto();
    await login.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL(/inventory/);

    // Add item and goto the checkout
    await cart.addItemByTestId('add-to-cart-sauce-labs-backpack');
    await cart.openCart();
    await cart.proceedToCheckout();
    await expect(checkout.isOnStepOne()).resolves.toBeTruthy();

    // Filling the customer information and continue
    await checkout.fillCustomerInfo('Kavi', 'Piyu', '12345');
    await expect(checkout.isOnStepTwo()).resolves.toBeTruthy();

    // Finish and assert confirmation
    await checkout.finishOrder();
    // wait for the confirmation 
    await expect(page.locator('.complete-header')).toContainText('Thank you for your order!');
  });

  //negative scenario
  test('Negative: Incomplete Checkout Validation (leave required fields empty)', async ({ page }) => {
    const login = new LoginPage(page);
    const cart = new CartPage(page);
    const checkout = new CheckoutPage(page);

    // Login and add item
    await login.goto();
    await login.login('standard_user', 'secret_sauce');
    await expect(page).toHaveURL(/inventory/);

    await cart.addItemByTestId('add-to-cart-sauce-labs-backpack');
    await cart.openCart();
    await cart.proceedToCheckout();
    await expect(checkout.isOnStepOne()).resolves.toBeTruthy();

    // click Continue without filling details
    await checkout.clickContinue();

    // Check validation error
    const errorText = await checkout.getErrorText();

    expect(errorText, 'Expected validation error on incomplete checkout but none found. If app proceeds, file a bug.').not.toBeNull();

    //cannot move to next step 
    expect(await checkout.isOnStepTwo(), 'Expected to remain on step one when fields are empty').toBeFalsy();
  });

});
