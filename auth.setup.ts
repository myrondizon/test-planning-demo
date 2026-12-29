import { expect, test as setup } from '@playwright/test';
import { STORAGE_STATE } from './playwright.config';
import { login } from './playwright-tests/methods/login';
import { users } from './playwright-tests/methods/testData';

// The site's session cookie lasts 10 minutes, so this runs before every test run
// instead of reusing a session saved earlier.
setup('sign in as standard user', async ({ page }) => {
  await login(page, users.standard);
  await expect(page).toHaveURL('/inventory.html');
  await page.context().storageState({ path: STORAGE_STATE });
});
