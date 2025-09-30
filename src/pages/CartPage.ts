import { Page, Locator } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly cartLink: Locator;
  readonly cartItems: Locator;
  readonly checkoutButton: Locator;
  readonly cartBadge: Locator; 

  constructor(page: Page) {
    this.page = page;
    this.cartLink = page.locator('.shopping_cart_link');
    this.cartItems = page.locator('.cart_item .inventory_item_name');
    this.checkoutButton = page.locator('[data-test="checkout"]');
    this.cartBadge = page.locator('.shopping_cart_badge');
  }

  
   // Add item to cart
  async addItemByTestId(addButtonTestId: string) {
    await this.page.click(`[data-test="${addButtonTestId}"]`);
  }

  
   // Get the names of items 
  async openCartAndGetItems(): Promise<string[]> {
    await this.cartLink.click();         
    return this.cartItems.allTextContents();
  }

  
   // Open cart 
  async openCart() {
    await this.cartLink.click();
  }

  
   // Proceed to checkout
  async proceedToCheckout() {
    await this.checkoutButton.click();
  }

  
   // Return the cart badge number
  async getCartBadgeText(): Promise<string | null> {
    if ((await this.cartBadge.count()) === 0) return null;
    return (await this.cartBadge.textContent())?.trim() ?? null;
  }
}
