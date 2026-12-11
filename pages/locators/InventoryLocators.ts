import type { Locator, Page } from '@playwright/test';

export class InventoryLocators {
  constructor(private readonly page: Page) {}

  get title(): Locator {
    return this.page.getByText('Products', { exact: true });
  }

  get sort(): Locator {
    return this.page.getByRole('combobox', { name: 'Sort products' });
  }

  get cart(): Locator {
    return this.page.getByRole('button', { name: /^Cart,/ });
  }

  get prices(): Locator {
    return this.page.getByTestId('inventory-item-price');
  }

  item(productName: string): Locator {
    return this.page.getByTestId('inventory-item').filter({
      has: this.page.getByRole('button', {
        name: `View details for ${productName}`,
        exact: true,
      }),
    });
  }

  addToCartButton(productName: string): Locator {
    return this.item(productName).getByRole('button', { name: 'Add to cart', exact: true });
  }
}
