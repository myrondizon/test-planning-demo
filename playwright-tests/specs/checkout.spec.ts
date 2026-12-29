import { expect, test } from '@playwright/test';
import { getOrderTotals, startCheckout, submitCustomerInfo } from '../methods/checkout';
import { addToCart, getProductPrices } from '../methods/inventory';
import { customer, products } from '../methods/testData';

test.describe('Checkout', () => {
  test('CHK-1: user can buy several products', async ({ page }) => {
    await page.goto('/inventory.html');
    await addToCart(page, products.backpack);
    await addToCart(page, products.bikeLight);
    await startCheckout(page);
    await submitCustomerInfo(page, customer);

    await test.step('order summary is correct', async () => {
      await expect(page).toHaveURL('/checkout-step-two.html');
      await expect(page.getByTestId('inventory-item-name')).toHaveText([
        products.backpack,
        products.bikeLight,
      ]);

      const prices = await getProductPrices(page);
      const { subtotal, tax, total } = await getOrderTotals(page);
      expect(subtotal).toBeCloseTo(prices.reduce((sum, price) => sum + price, 0), 2);
      expect(total).toBeCloseTo(subtotal + tax, 2);
    });

    await test.step('order completes and the cart is emptied', async () => {
      await page.getByTestId('finish').click();
      await expect(page.getByTestId('complete-header')).toHaveText('Thank you for your order!');
      await expect(page.getByTestId('shopping-cart-badge')).toBeHidden();
    });
  });

  const missingFields = [
    { id: 'CHK-2', field: 'firstName', label: 'First Name' },
    { id: 'CHK-3', field: 'lastName', label: 'Last Name' },
    { id: 'CHK-4', field: 'postalCode', label: 'Postal Code' },
  ];

  for (const { id, field, label } of missingFields) {
    test(`${id}: ${label} is required`, async ({ page }) => {
      await page.goto('/inventory.html');
      await addToCart(page, products.backpack);
      await startCheckout(page);
      await submitCustomerInfo(page, { ...customer, [field]: '' });

      await expect(page.getByTestId('error')).toHaveText(`Error: ${label} is required`);
      await expect(page).toHaveURL('/checkout-step-one.html');
    });
  }
});
