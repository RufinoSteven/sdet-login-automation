const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

test.describe('Login Page', () => {
  let loginPage;

  // Initialize Page Object and navigate before each test
  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  // Test: Successful login with valid credentials
  test('should login successfully with valid credentials', async ({ page }) => {
    await loginPage.login('tomsmith', 'SuperSecretPassword!');
    const flash = (await loginPage.getFlashMessage()).trim();
    expect(flash).toContain('You logged into a secure area!');
    await expect(page).toHaveURL('https://the-internet.herokuapp.com/secure');
  });

  // Test: Login with invalid username
  test('should show error for invalid username', async ({ page }) => {
    await loginPage.login('invalid', 'SuperSecretPassword!');
    const flash = (await loginPage.getFlashMessage()).trim();
    expect(flash).toContain('Your username is invalid!');
    await expect(page).toHaveURL('https://the-internet.herokuapp.com/login');
  });

  // Test: Login with invalid password
  test('should show error for invalid password', async ({ page }) => {
    await loginPage.login('tomsmith', 'invalid');
    const flash = (await loginPage.getFlashMessage()).trim();
    expect(flash).toContain('Your password is invalid!');
    await expect(page).toHaveURL('https://the-internet.herokuapp.com/login');
  });
});
