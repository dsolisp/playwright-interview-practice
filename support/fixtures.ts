import { test as base } from '@playwright/test';
import { CheckoutActions } from '../pages/actions/CheckoutActions';
import { InventoryActions } from '../pages/actions/InventoryActions';
import { LoginActions } from '../pages/actions/LoginActions';
import { CartLocators } from '../pages/locators/CartLocators';
import { CheckoutLocators } from '../pages/locators/CheckoutLocators';
import { InventoryLocators } from '../pages/locators/InventoryLocators';
import { LoginLocators } from '../pages/locators/LoginLocators';

type AppFixtures = {
  login: LoginActions;
  loginLocators: LoginLocators;
  inventory: InventoryActions;
  inventoryLocators: InventoryLocators;
  cartLocators: CartLocators;
  checkout: CheckoutActions;
  checkoutLocators: CheckoutLocators;
};

export const test = base.extend<AppFixtures>({
  login: async ({ page }, use) => {
    await use(new LoginActions(page));
  },
  loginLocators: async ({ page }, use) => {
    await use(new LoginLocators(page));
  },
  inventory: async ({ page }, use) => {
    await use(new InventoryActions(page));
  },
  inventoryLocators: async ({ page }, use) => {
    await use(new InventoryLocators(page));
  },
  cartLocators: async ({ page }, use) => {
    await use(new CartLocators(page));
  },
  checkout: async ({ page }, use) => {
    await use(new CheckoutActions(page));
  },
  checkoutLocators: async ({ page }, use) => {
    await use(new CheckoutLocators(page));
  },
});

export { expect } from '@playwright/test';
