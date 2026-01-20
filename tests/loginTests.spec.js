const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/loginPage');
const { testUsers, baseURL} = require('../config/testConfig');

test.describe('Login - positive Tests', () => {
  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.login(testUsers.validUser.username, testUsers.validUser.password);
  });

  test('Successfully login with valid credentials', async () => {
    const isLoggedIn = await loginPage.isLoggedIn();
    expect(isLoggedIn).toBe(true);
  });

  test('Verify user profile is accessible after login', async () => {
    const fullName = await loginPage.getFullName();
    const username = await loginPage.getUsername();

    expect(username).toBe('Solon_Robel60');
    expect(fullName).toBe('Lenore L');
  });
});

test.describe('Login - negative Tests', () => {
  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.navigate();
  });

  const invalidFormInputs = [
    { name: 'Empty fields', username: '', password: '' },
    { name: 'Only username', username: testUsers.validUser.username, password: '' },
    { name: 'Only password', username: '', password: testUsers.validUser.password },
    { name: 'Short password', username: testUsers.validUser.username, password: 's3c' },
  ];

  for (const { name, username, password } of invalidFormInputs) {
    test(`Login button should be disabled: ${name}`, async ({ page }) => {
      await loginPage.fillInput(loginPage.usernameInput, username);
      await loginPage.fillInput(loginPage.passwordInput, password);

      await expect(loginPage.loginButton).toBeDisabled();
    });
  }

  const invalidCredentials = [
    { name: 'Wrong username and password', username: testUsers.invalidUser.username, password: testUsers.invalidUser.password },
    { name: 'Correct username, wrong password', username: testUsers.validUser.username, password: testUsers.invalidUser.password },
    { name: 'Wrong username, correct password', username: testUsers.invalidUser.username, password: testUsers.validUser.password },
    { name: 'SQL injection in username', username: "' OR 1=1 --", password: 's3cret' },
    { name: 'SQL injection in password', username: 'Solon_Robel60', password: "' OR 1=1 --" },
    { name: 'SQL injection in both', username: "' OR 1=1 --", password: "' OR 1=1 --" },
  ];

  for (const { name, username, password } of invalidCredentials) {
    test(`Should show error message: ${name}`, async ({ page }) => {
      await loginPage.fillInput(loginPage.usernameInput, username);
      await loginPage.fillInput(loginPage.passwordInput, password);

      await expect(loginPage.loginButton).toBeEnabled();
      await loginPage.click(loginPage.loginButton);

      await expect(loginPage.errorMessage).toBeVisible();
      await expect(loginPage.errorMessage).toContainText('Username or password is invalid');
    });
  }
});

