import { expect, test } from '@playwright/test';
import { expectLoginRejected, login } from '../methods/login';
import { users } from '../methods/testData';

// These tests cover signing in, so they start without the saved session.
test.use({ storageState: { cookies: [], origins: [] } });

test.describe('Login', () => {
  test('LOGIN-1: valid user can log in', async ({ page }) => {
    await login(page, users.standard);

    await expect(page).toHaveURL('/inventory.html');
    await expect(page.getByTestId('title')).toHaveText('Products');
  });

  const mismatch = 'Username and password do not match any user in this service';
  const rejectedLogins = [
    {
      title: 'LOGIN-2: invalid username is rejected',
      credentials: { ...users.standard, username: 'unknown_user' },
      message: mismatch,
    },
    {
      title: 'LOGIN-3: invalid password is rejected',
      credentials: { ...users.standard, password: 'wrong_password' },
      message: mismatch,
    },
    {
      title: 'LOGIN-4: invalid username and password are rejected',
      credentials: { username: 'unknown_user', password: 'wrong_password' },
      message: mismatch,
    },
    {
      title: 'LOGIN-5: empty fields are rejected',
      credentials: { username: '', password: '' },
      message: 'Username is required',
    },
    {
      title: 'LOGIN-6: suspended user is rejected',
      credentials: users.lockedOut,
      message: 'Sorry, this user has been locked out.',
    },
  ];

  for (const { title, credentials, message } of rejectedLogins) {
    test(title, async ({ page }) => {
      await login(page, credentials);
      await expectLoginRejected(page, message);
    });
  }

  test('LOGIN-7: error message fits inside its container', async ({ page }) => {
    // Reports a failure once the bug is fixed, as a reminder to remove this line.
    test.fail(true, 'Known bug: see "Error message text does not fit" in the README');

    await login(page, { ...users.standard, password: 'wrong_password' });
    const container = page.locator('.error-message-container');
    await expect(container).toContainText(mismatch);

    const overflow = await container.evaluate((el) => el.scrollHeight - el.clientHeight);
    expect(overflow).toBeLessThanOrEqual(0);
  });
});
