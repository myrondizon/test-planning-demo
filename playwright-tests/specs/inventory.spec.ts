import { expect, test } from '@playwright/test';
import {
  addToCart,
  getProductNames,
  getProductPrices,
  removeFromCart,
  sortBy,
} from '../methods/inventory';
import { products } from '../methods/testData';

test.describe('Inventory', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/inventory.html');
    await expect(page.getByTestId('inventory-item')).toHaveCount(6);
  });

  test('INV-1: products can be sorted by name', async ({ page }) => {
    const aToZ = (await getProductNames(page)).sort();

    await sortBy(page, 'Name (Z to A)');
    await expect.poll(() => getProductNames(page)).toEqual(aToZ.toReversed());

    await sortBy(page, 'Name (A to Z)');
    await expect.poll(() => getProductNames(page)).toEqual(aToZ);
  });

  test('INV-2: products can be sorted by price', async ({ page }) => {
    const lowToHigh = (await getProductPrices(page)).sort((a, b) => a - b);

    await sortBy(page, 'Price (low to high)');
    await expect.poll(() => getProductPrices(page)).toEqual(lowToHigh);

    await sortBy(page, 'Price (high to low)');
    await expect.poll(() => getProductPrices(page)).toEqual(lowToHigh.toReversed());
  });

  test('INV-3: cart badge follows items being added and removed', async ({ page }) => {
    const badge = page.getByTestId('shopping-cart-badge');
    await expect(badge).toBeHidden();

    await addToCart(page, products.backpack);
    await addToCart(page, products.bikeLight);
    await expect(badge).toHaveText('2');

    await removeFromCart(page, products.backpack);
    await expect(badge).toHaveText('1');
  });
});
