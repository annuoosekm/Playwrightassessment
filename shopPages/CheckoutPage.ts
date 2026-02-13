import { Locator, Page, expect } from '@playwright/test';
import { PurchaseData } from '../testData/purchaseData.type';

export class CheckoutPage {
    constructor(private page: Page) {}


    fieldError(inputId: string): Locator {
  return this.page
    .locator('shop-input')
    .filter({ has: this.page.locator(`#${inputId}`) })
    .locator('shop-md-decorator');
}

  async fillCheckoutDetails(data: PurchaseData) {

  await this.page.getByRole('textbox', { name: 'Email Account Information' }).fill(data.email);
  await this.page.getByRole('textbox', { name: 'Phone Number Account' }).fill(data.phone);
  await this.page.getByRole('textbox', { name: 'Address Shipping Address' }).fill(data.address);
  await this.page.getByRole('textbox', { name: 'City Shipping Address' }).fill(data.city);
  await this.page.getByRole('textbox', { name: 'State/Province Shipping' }).fill(data.state);
  await this.page.getByRole('textbox', { name: 'Zip/Postal Code Shipping' }).fill(data.zipCode);
  await this.page.locator('#shipCountry').selectOption('CA');
  await this.page.getByRole('textbox', { name: 'Cardholder Name' }).fill(data.cardName);
  await this.page.getByRole('textbox', { name: 'Card Number' }).fill(data.cardNumber);
  await this.page.getByLabel('Expiry month').selectOption(data.expiryMonth);
   await this.page.getByLabel('Expiry year').selectOption(data.expiryYear);
  await this.page.getByRole('textbox', { name: 'CVV' }).fill(data.cvv);
   await this.page.getByRole('button', { name: 'Place Order' }).click();
   //Checking the order confirmation message
   await expect(this.page.getByRole('heading', { name: 'Thank you' })).toBeVisible();
  await expect(this.page.getByRole('link', { name: 'Finish' })).toBeVisible();
   await this.page.getByRole('link', { name: 'Finish' }).click();
}

async verifyfieldrequiredvalidations() {
    await this.page.getByRole('button', { name: 'Place Order' }).click();
    await expect(this.fieldError('accountEmail')).toHaveAttribute('error-message', 'Invalid Email');
    await expect(this.fieldError('accountPhone')).toHaveAttribute('error-message', 'Invalid Phone Number');
    await expect(this.fieldError('shipAddress')).toHaveAttribute('error-message', 'Invalid Address');
    await expect(this.fieldError('shipCity')).toHaveAttribute('error-message', 'Invalid City');
    await expect(this.fieldError('shipState')).toHaveAttribute('error-message', 'Invalid State/Province');
    await expect(this.fieldError('shipZip')).toHaveAttribute('error-message', 'Invalid Zip/Postal Code');
    await expect(this.fieldError('ccName')).toHaveAttribute('error-message', 'Invalid Cardholder Name');
    await expect(this.fieldError('ccNumber')).toHaveAttribute('error-message', 'Invalid Card Number');
    await expect(this.fieldError('ccCVV')).toHaveAttribute('error-message', 'Invalid CVV');
}
}   