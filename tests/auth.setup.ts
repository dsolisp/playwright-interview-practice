import fs from 'node:fs';
import path from 'node:path';
import { expect, test as setup } from '@playwright/test';
import { LoginActions } from '../pages/actions/LoginActions';
import { InventoryLocators } from '../pages/locators/InventoryLocators';
import { standardUserAuthFile } from '../support/authFile';
import { UserFactory } from '../support/factories';

setup('authenticate as standard user', async ({ page }) => {
  fs.mkdirSync(path.dirname(standardUserAuthFile), { recursive: true });

  const login = new LoginActions(page);
  const inventory = new InventoryLocators(page);
  await login.signIn(UserFactory.standard());
  await expect(inventory.title).toBeVisible();
  await page.context().storageState({ path: standardUserAuthFile });
});
