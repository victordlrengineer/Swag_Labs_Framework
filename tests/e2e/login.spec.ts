import { test, expect } from '@fixtures/base.fixture';
import { LOGIN_ERRORS, USERS } from '@data/users.data';

test.describe('Authentication - Swag Labs', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('should login successfully with a standard user', async ({
    loginPage,
    inventoryPage,
    page,
  }) => {
    await loginPage.login(USERS.standard);

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventoryPage.pageTitle).toHaveText('Products');
    await expect(inventoryPage.inventoryItems.first()).toBeVisible();
  });

  test('should show an error for a locked out user', async ({ loginPage }) => {
    await loginPage.login(USERS.lockedOut);

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toHaveText(LOGIN_ERRORS.lockedOut);
  });

  test('should show an error for invalid credentials', async ({ loginPage }) => {
    await loginPage.login(USERS.invalid);

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(loginPage.errorMessage).toHaveText(LOGIN_ERRORS.invalidCredentials);
  });
});