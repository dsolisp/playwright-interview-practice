import { UserFactory } from '../support/factories';
import { expect, test } from '../support/fixtures';

test.describe('Login', () => {
  test('standard user reaches the inventory @smoke', async ({ login, inventoryLocators, page }) => {
    const user = UserFactory.standard();

    await test.step('Sign in', async () => {
      await login.signIn(user);
    });

    await test.step('Inventory is shown', async () => {
      await expect(page).toHaveURL(/\/inventory\.html/);
      await expect(inventoryLocators.title).toBeVisible();
    });
  });

  test('locked out user sees an error @smoke', async ({ login, loginLocators }) => {
    const user = UserFactory.lockedOut();

    await test.step('Sign in', async () => {
      await login.signIn(user);
    });

    await test.step('Locked-out error is shown', async () => {
      await expect(loginLocators.error).toContainText(/locked out/i);
    });
  });
});
