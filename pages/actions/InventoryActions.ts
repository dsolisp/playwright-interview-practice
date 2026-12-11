import type { Page } from '@playwright/test';
import { InventoryLocators } from '../locators/InventoryLocators';

export class InventoryActions {
  readonly locators: InventoryLocators;

  constructor(private readonly page: Page) {
    this.locators = new InventoryLocators(page);
  }

  async open(): Promise<void> {
    await this.page.goto('/inventory.html');
    await this.locators.title.waitFor({ state: 'visible' });
  }

  async addAndOpenCart(productName: string): Promise<void> {
    await this.locators.addToCartButton(productName).click();
    await this.locators.cart.click();
  }
}
