const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/loginPage');
const DashboardPage = require('../pages/dashboardPage');
const MyAccountPage = require('../pages/myAccountPage');
const { testUsers } = require('../config/testConfig');

const TEST_CREDENTIALS = testUsers.validUser;

test.describe('My Account Tests', () => {
    let loginPage;
    let dashboardPage;
    let myAccountPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        dashboardPage = new DashboardPage(page);
        myAccountPage = new MyAccountPage(page);
        await loginPage.navigate();
        await loginPage.login(TEST_CREDENTIALS.username, TEST_CREDENTIALS.password);
        await dashboardPage.waitForPageLoad();
        await dashboardPage.navigateToSidebarLink(myAccountPage.myAccountSideNavLink);
    });

    test('Verify my accounts page elements', async ({ page }) => {
        const AreElementsVisible = await myAccountPage.areCustomerDataFieldsVisible();
        expect(AreElementsVisible).toBe(true);
    });
});