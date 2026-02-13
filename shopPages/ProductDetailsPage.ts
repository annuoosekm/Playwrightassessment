import { Page, expect } from '@playwright/test';
import { PurchaseData } from '../testData/purchaseData.type';

export class ProductDetailsPage {
  constructor(private page: Page) {}

  
  async verifiypagedetails() {
    await expect(this.page.getByRole('heading', { name: 'Men\'s Tech Shell Full-Zip' })).toContainText('Men\'s Tech Shell Full-Zip');
    
  }
  async selectSizeAndQuantity(data: PurchaseData) {
    await this.page.getByLabel('Size').selectOption(data.size);
      await this.page.getByLabel('Quantity').selectOption(data.quantity);
    }

    async clickAddToCart() {
      await this.page.getByRole('button', { name: 'Add this item to cart' }).click();
    }

    async ViewCartButton() {
      await expect(this.page.getByRole('link', { name: 'View Cart' })).toBeVisible();
      await this.page.getByRole('link', { name: 'View Cart' }).click();
      
    }
}