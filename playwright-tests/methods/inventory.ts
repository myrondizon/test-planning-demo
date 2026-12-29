import type { Page } from '@playwright/test';

export type SortOption =
  | 'Name (A to Z)'
  | 'Name (Z to A)'
  | 'Price (low to high)'
  | 'Price (high to low)';

export function productCard(page: Page, name: string) {
  return page
    .getByTestId('inventory-item')
    .filter({ has: page.getByTestId('inventory-item-name').getByText(name, { exact: true }) });
}

export async function addToCart(page: Page, name: string) {
  await productCard(page, name).getByRole('button', { name: 'Add to cart' }).click();
}

export async function removeFromCart(page: Page, name: string) {
  await productCard(page, name).getByRole('button', { name: 'Remove' }).click();
}

export async function sortBy(page: Page, option: SortOption) {
  await page.getByTestId('product-sort-container').selectOption({ label: option });
}

export async function getProductNames(page: Page) {
  return page.getByTestId('inventory-item-name').allTextContents();
}

export async function getProductPrices(page: Page) {
  const prices = await page.getByTestId('inventory-item-price').allTextContents();
  return prices.map(parsePrice);
}

/** "Item total: $29.99" -> 29.99 */
export function parsePrice(text: string) {
  const match = text.match(/\$(\d+\.\d{2})/);
  if (!match) throw new Error(`No price found in "${text}"`);
  return Number(match[1]);
}
