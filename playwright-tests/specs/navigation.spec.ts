import { expect, test } from '@playwright/test';
import { menuOptions, openMenu } from '../methods/navigation';

test.describe('Navigation menu', () => {
  test('NAV-1: hamburger icon opens the menu with the correct options', async ({ page }) => {
    await page.goto('/inventory.html');
    await openMenu(page);

    await expect(menuOptions(page)).toHaveText([
      'All Items',
      'Dynamic Catalog',
      'About',
      'Logout',
      'Reset App State',
    ]);
  });

  test('NAV-2: All Items opens the inventory page', async ({ page }) => {
    await page.goto('/cart.html');
    await openMenu(page);
    await page.getByTestId('inventory-sidebar-link').click();

    await expect(page).toHaveURL('/inventory.html');
    await expect(page.getByTestId('title')).toHaveText('Products');
  });

  test('NAV-3: About opens the Sauce Labs site', async ({ page }) => {
    // Stub the external site so the test doesn't depend on it being up.
    await page.route('https://saucelabs.com/**', (route) =>
      route.fulfill({ contentType: 'text/html', body: '<h1>Sauce Labs</h1>' }),
    );
    await page.goto('/inventory.html');
    await openMenu(page);
    await page.getByTestId('about-sidebar-link').click();

    await expect(page).toHaveURL('https://saucelabs.com/');
  });

  test('NAV-4: Logout ends the session', async ({ page }) => {
    await page.goto('/inventory.html');
    await openMenu(page);
    await page.getByTestId('logout-sidebar-link').click();

    await expect(page).toHaveURL('/');
    await expect(page.getByTestId('login-button')).toBeVisible();

    // The inventory page must no longer be reachable.
    await page.goto('/inventory.html');
    await expect(page.getByTestId('error')).toContainText(
      "You can only access '/inventory.html' when you are logged in.",
    );
  });
});
