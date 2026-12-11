import type { Page } from '@playwright/test';
import type { Buyer } from '../../support/factories';
import { CartLocators } from '../locators/CartLocators';
import { CheckoutLocators } from '../locators/CheckoutLocators';

export class CheckoutActions {
  private readonly cart: CartLocators;
  private readonly checkout: CheckoutLocators;

  constructor(page: Page) {
    this.cart = new CartLocators(page);
    this.checkout = new CheckoutLocators(page);
  }

  async placeOrder(buyer: Buyer): Promise<void> {
    await this.cart.checkout.click();
    await this.checkout.firstName.fill(buyer.firstName);
    await this.checkout.lastName.fill(buyer.lastName);
    await this.checkout.postalCode.fill(buyer.postalCode);
    await this.checkout.continueButton.click();
    await this.checkout.finish.click();
  }
}
