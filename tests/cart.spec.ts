import { ProductFactory } from '../support/factories';
import { expect, test } from '../support/fixtures';

test.describe('Cart', () => {
  test('adds a product and updates the cart badge @smoke', async ({
    inventory,
    inventoryLocators,
  }) => {
    const product = ProductFactory.backpack();

    await test.step('Open the inventory', async () => {
      await inventory.open();
    });

    await test.step('Add the backpack', async () => {
      await inventoryLocators.addToCartButton(product.name).click();
    });

    await test.step('Cart names one item', async () => {
      await expect(inventoryLocators.cart).toHaveAccessibleName(/Cart, 1 item/);
    });
  });
});
