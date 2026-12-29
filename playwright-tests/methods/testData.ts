export type Credentials = { username: string; password: string };

// Public demo credentials, listed on the saucedemo.com login page.
const password = 'secret_sauce';

export const users = {
  standard: { username: 'standard_user', password },
  lockedOut: { username: 'locked_out_user', password },
} satisfies Record<string, Credentials>;

export const customer = {
  firstName: 'Test',
  lastName: 'Customer',
  postalCode: '1000',
};

export const products = {
  backpack: 'Sauce Labs Backpack',
  bikeLight: 'Sauce Labs Bike Light',
};
