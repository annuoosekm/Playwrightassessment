import { Page, expect } from '@playwright/test';

export class HomePage {
  constructor(private page: Page) {}

  async shopnavigation() {
    await this.page.goto('https://shop.polymer-project.org/');
    //Verifying the user is on Shop Home page
    await expect(this.page.getByRole('link', { name: 'SHOP Home' })).toBeVisible();
  }

  async clickshopNow() {
    await this.page.getByRole('link', { name: 'Men\'s Outerwear Shop Now' }).click();
    //Verifying the user is navigated to Men's Outerwear listing page
    await expect(this.page.getByRole('heading', { name: 'Men\'s Outerwear' })).toBeVisible();
  }

}