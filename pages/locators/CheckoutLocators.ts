import type { Locator, Page } from '@playwright/test';

export class CheckoutLocators {
  constructor(private readonly page: Page) {}

  get firstName(): Locator {
    return this.page.getByRole('textbox', { name: 'First Name' });
  }

  get lastName(): Locator {
    return this.page.getByRole('textbox', { name: 'Last Name' });
  }

  get postalCode(): Locator {
    return this.page.getByRole('textbox', { name: 'Zip/Postal Code' });
  }

  get continueButton(): Locator {
    return this.page.getByRole('button', { name: 'Continue', exact: true });
  }

  get finish(): Locator {
    return this.page.getByRole('button', { name: 'Finish', exact: true });
  }

  get confirmation(): Locator {
    return this.page.getByRole('heading', { name: 'Thank you for your order!' });
  }
}
