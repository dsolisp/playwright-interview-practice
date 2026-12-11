import type { Locator, Page } from '@playwright/test';

export class LoginLocators {
  constructor(private readonly page: Page) {}

  get username(): Locator {
    return this.page.getByRole('textbox', { name: 'Username' });
  }

  get password(): Locator {
    return this.page.getByRole('textbox', { name: 'Password' });
  }

  get loginButton(): Locator {
    return this.page.getByRole('button', { name: 'Login' });
  }

  get error(): Locator {
    return this.page.getByRole('alert');
  }
}
