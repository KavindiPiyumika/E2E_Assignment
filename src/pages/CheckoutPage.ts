import { Page, Locator } from '@playwright/test';

export class CheckoutPage {
  readonly page: Page;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly finishButton: Locator;
  readonly confirmationText: Locator;
  readonly errorContainer: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstNameInput = page.locator('[data-test="firstName"], #first-name');
    this.lastNameInput = page.locator('[data-test="lastName"], #last-name');
    this.postalCodeInput = page.locator('[data-test="postalCode"], #postal-code');
    this.continueButton = page.locator('[data-test="continue"], #continue');
    this.finishButton = page.locator('[data-test="finish"], #finish');
    this.confirmationText = page.locator('.complete-header');
    this.errorContainer = page.locator('.error-message-container, [data-test="error"]');
  }

  //  loging and continue for positive scenario
  async fillCustomerInfo(first: string, last: string, postal: string) {
    await this.firstNameInput.fill(first);
    await this.lastNameInput.fill(last);
    await this.postalCodeInput.fill(postal);
    await this.continueButton.click();
  }

  //  click continue without filling details
  async clickContinue() {
    await this.continueButton.click();
  }

  // Finish the order
  async finishOrder() {
    await this.finishButton.click();
  }

  // display confirmation text
  async getConfirmationText(): Promise<string | null> {
    if ((await this.confirmationText.count()) === 0) return null;
    return (await this.confirmationText.textContent())?.trim() ?? null;
  }

  // display error text
  async getErrorText(): Promise<string | null> {
    const count = await this.errorContainer.count();
    if (count === 0) return null;

    //  multiple matches, get all texts and return the first non-empty one
    if (count === 1) {
      const t = await this.errorContainer.textContent();
      return t ? t.trim() : null;
    }

    const all = await this.errorContainer.allTextContents();
    for (const t of all) {
      const trimmed = t?.trim();
      if (trimmed) return trimmed;
    }
    return null;
  }

  async isOnStepOne(): Promise<boolean> {
    return this.page.url().includes('checkout-step-one');
  }
  async isOnStepTwo(): Promise<boolean> {
    return this.page.url().includes('checkout-step-two');
  }
}
