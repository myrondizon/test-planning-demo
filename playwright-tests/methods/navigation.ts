import { expect, type Page } from '@playwright/test';

export function menuOptions(page: Page) {
  return page.getByRole('navigation').locator('.menu-item');
}

export async function openMenu(page: Page) {
  await page.getByRole('button', { name: 'Open Menu' }).click();
  await expect(page.getByRole('button', { name: 'Close Menu' })).toBeVisible();
}
