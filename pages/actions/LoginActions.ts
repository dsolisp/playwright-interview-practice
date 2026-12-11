import type { Page } from '@playwright/test';
import type { Credentials } from '../../support/factories';
import { LoginLocators } from '../locators/LoginLocators';

export class LoginActions {
  readonly locators: LoginLocators;

  constructor(private readonly page: Page) {
    this.locators = new LoginLocators(page);
  }

  async signIn(user: Credentials): Promise<void> {
    await this.page.goto('/');
    await this.locators.username.fill(user.username);
    await this.locators.password.fill(user.password);
    await this.locators.loginButton.click();
  }
}
