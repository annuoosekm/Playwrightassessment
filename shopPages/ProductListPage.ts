import { Page, expect } from '@playwright/test';

export class ProductListPage {
  constructor(private page: Page) {}

  
  async selectingproductanddetails() {
    await this.page.getByRole('link', { name: 'Men\'s Tech Shell Full-Zip Men' }).click();
     //Verifying the user is navigated to product details page
    await expect(this.page.getByRole('heading', { name: 'Men\'s Tech Shell Full-Zip' })).toBeVisible();
  }

}