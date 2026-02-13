import { Page, expect } from '@playwright/test';

export class Cart {
  constructor(private page: Page) {}
    
  async verifyCartDetails() {

     await expect(this.page.getByRole('heading', { name: 'Your Cart' })).toBeVisible();
  await expect(this.page.locator('shop-cart')).toMatchAriaSnapshot(`- text: (1 item)`);
   await this.page.locator('shop-cart-item').getByText('L', { exact: true });
  }

   async clickCheckOutButton() {
    await this.page.getByRole('link', { name: 'Checkout' }).click();
   }

   async removeTheProductFromCart() {
    await this.page.getByRole('button', { name: 'Delete item Men\'s Tech Shell' }).click();
   }

  async Emptycartvalidation() {
   await expect(this.page.getByRole('paragraph')).toContainText('Your  is empty.');
  }
}