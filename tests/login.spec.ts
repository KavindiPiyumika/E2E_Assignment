import { test, expect } from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage';

test.describe('Login - Positive & Negative Login', () => {

  //positive scenario
test('Positive: valid login should succeed', async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login('standard_user', 'secret_sauce');

  // Check success by URL 
  await expect(page).toHaveURL(/inventory/);
  await expect(page.locator('.inventory_list')).toBeVisible();
});

//negative scenario
test('Negative: invalid login should show error', async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login('wrong_user', 'wrong_pass');

  // Check error text appeared when wrong scenario
  const err = await login.getErrorText();
  expect(err).toContain('Epic sadface');
  await expect(page).toHaveURL(/saucedemo/);
});

});
