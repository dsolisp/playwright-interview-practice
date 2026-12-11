import { BuyerFactory, ProductFactory } from '../support/factories';
import { expect, test } from '../support/fixtures';

test.describe('Checkout', () => {
  test('checks out one product @smoke', async ({
    inventory,
    cartLocators,
    checkout,
    checkoutLocators,
  }) => {
    const product = ProductFactory.backpack();
    const buyer = BuyerFactory.create();

    await test.step('Add the backpack and open the cart', async () => {
      await inventory.open();
      await inventory.addAndOpenCart(product.name);
    });

    await test.step('Cart lists the backpack', async () => {
      await expect(cartLocators.item(product.name)).toBeVisible();
    });

    await test.step('Place the order', async () => {
      await checkout.placeOrder(buyer);
    });

    await test.step('Order confirmation is shown', async () => {
      await expect(checkoutLocators.confirmation).toHaveText(/Thank you for your order/);
    });
  });
});
