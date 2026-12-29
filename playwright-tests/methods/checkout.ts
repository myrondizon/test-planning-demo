import type { Page } from '@playwright/test';
import { parsePrice } from './inventory';
import type { customer } from './testData';

export async function startCheckout(page: Page) {
  await page.getByTestId('shopping-cart-link').click();
  await page.getByTestId('checkout').click();
}

export async function submitCustomerInfo(page: Page, info: typeof customer) {
  await page.getByTestId('firstName').fill(info.firstName);
  await page.getByTestId('lastName').fill(info.lastName);
  await page.getByTestId('postalCode').fill(info.postalCode);
  await page.getByTestId('continue').click();
}

export async function getOrderTotals(page: Page) {
  const read = async (testId: string) =>
    parsePrice(await page.getByTestId(testId).innerText());

  return {
    subtotal: await read('subtotal-label'),
    tax: await read('tax-label'),
    total: await read('total-label'),
  };
}
