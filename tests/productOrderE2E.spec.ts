import { test } from '@playwright/test';
import { HomePage } from '../shopPages/homePage';
import { ProductListPage } from '../shopPages/ProductListPage';
import { ProductDetailsPage } from '../shopPages/productDetailsPage';
import { Cart } from '../shopPages/CartPage';
import { CheckoutPage } from '../shopPages/CheckoutPage';
import type { PurchaseData } from '../testData/purchaseData.type';
import purchaseData from '../testData/purchaseData.json';

test('E2E Purchase Flow', async ({ page }) => {
  const home = new HomePage(page);
  const productList = new ProductListPage(page);
    const details = new ProductDetailsPage(page);
    const cart = new Cart(page);
    const checkout = new CheckoutPage(page);
    const data = purchaseData as PurchaseData;

  await home.shopnavigation();
  await home.clickshopNow();
  await productList.selectingproductanddetails();
  await details.ViewCartButton();
  await details.selectSizeAndQuantity(data);
  await details.clickAddToCart();
  await details.ViewCartButton();
  await cart.verifyCartDetails();
  await cart.clickCheckOutButton();
  await checkout.fillCheckoutDetails(data);
});