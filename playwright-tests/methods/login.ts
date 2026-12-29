import { expect, type Page } from '@playwright/test';
import type { Credentials } from './testData';

export async function submitCredentials(page: Page, { username, password }: Credentials) {
  await page.getByTestId('username').fill(username);
  await page.getByTestId('password').fill(password);
  await page.getByTestId('login-button').click();
}

export async function login(page: Page, credentials: Credentials) {
  await page.goto('/');
  await submitCredentials(page, credentials);
}

/** Checks that the user is still on the login page, with both fields flagged and the message shown. */
export async function expectLoginRejected(page: Page, message: string) {
  await expect(page.getByTestId('error')).toHaveText(`Epic sadface: ${message}`);
  await expect(page.getByTestId('username')).toHaveClass(/input_error/);
  await expect(page.getByTestId('password')).toHaveClass(/input_error/);
  await expect(page).toHaveURL('/');
}
