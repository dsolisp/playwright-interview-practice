import type { Locator, Page } from '@playwright/test';

export class CartLocators {
  constructor(private readonly page: Page) {}

  get checkout(): Locator {
    return this.page.getByRole('button', { name: 'Checkout', exact: true });
  }

  item(productName: string): Locator {
    return this.page.getByTestId('inventory-item').filter({
      has: this.page.getByRole('button', {
        name: `View details for ${productName}`,
        exact: true,
      }),
    });
  }
}
