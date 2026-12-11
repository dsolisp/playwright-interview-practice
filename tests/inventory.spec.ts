import { SortFactory } from '../support/factories';
import { expect, test } from '../support/fixtures';

function isAscending(values: number[]): boolean {
  if (values.length < 2) {
    return false;
  }

  for (let index = 1; index < values.length; index += 1) {
    const previous = values[index - 1];
    const current = values[index];
    if (previous === undefined || current === undefined || previous > current) {
      return false;
    }
  }

  return true;
}

function pricesFrom(texts: string[]): number[] {
  return texts.map((text) => Number(text.replace(/[^0-9.]/g, '')));
}

test.describe('Inventory', () => {
  test('sorts products by price low to high @smoke', async ({ inventory, inventoryLocators }) => {
    await test.step('Open the inventory', async () => {
      await inventory.open();
    });

    const priceLowToHigh = SortFactory.priceLowToHigh();

    await test.step('Sort by price low to high', async () => {
      await inventoryLocators.sort.selectOption({ label: priceLowToHigh.label });
    });

    await test.step('Prices ascend', async () => {
      await expect(inventoryLocators.sort).toHaveValue(priceLowToHigh.value);
      await expect
        .poll(async () => isAscending(pricesFrom(await inventoryLocators.prices.allTextContents())))
        .toBe(true);
    });
  });
});
