const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/loginPage');
const DashboardPage = require('../pages/dashboardPage');
const { testUsers } = require('../config/testConfig');

const TEST_CREDENTIALS = testUsers.validUser;

test.describe('Dashboard Tests', () => {
    let loginPage;
    let dashboardPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        dashboardPage = new DashboardPage(page);
        await loginPage.navigate();
        await loginPage.login(TEST_CREDENTIALS.username, TEST_CREDENTIALS.password);
        await dashboardPage.waitForPageLoad();
    });

    test('Verify dashboard page elements', async ({ page }) => {
        // Verify header is visible with all header elements
        const headerVisible = await dashboardPage.isHeaderVisible();
        expect(headerVisible).toBe(true);

        // Verify side navigation panel is visible with all navigation elements
        const sideNavVisible = await dashboardPage.isSideNavigationPanelVisible();
        expect(sideNavVisible).toBe(true);

        // Verify logout button is visible
        const logoutVisible = await dashboardPage.isLogoutButtonVisible();
        expect(logoutVisible).toBe(true);

        // Verify user is logged in
        const isLoggedIn = await loginPage.isLoggedIn();
        expect(isLoggedIn).toBe(true);

        // Verify user information is accessible
        const fullName = await loginPage.getFullName();
        expect(fullName).toBeTruthy();

        const username = await loginPage.getUsername();
        expect(username).toBeTruthy();
    });

    test('Verify logout functionality', async ({ page }) => {
        // Verify logout button is visible
        const isLoggedIn = await loginPage.isLoggedIn();
        expect(isLoggedIn).toBe(true);

        const logoutVisible = await dashboardPage.isLogoutButtonVisible();
        expect(logoutVisible).toBe(true);
        await dashboardPage.logout();

        // Verify logout button is no longer visible
        const logoutStillVisible = await dashboardPage.isLogoutButtonVisible();
        expect(logoutStillVisible).toBe(false);
    });

});

test.describe('Home tests', () => {
    let loginPage;
    let dashboardPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        dashboardPage = new DashboardPage(page);
        await loginPage.navigate();
        await loginPage.login(TEST_CREDENTIALS.username, TEST_CREDENTIALS.password);
        await dashboardPage.waitForPageLoad();
    });

    test('Verify all menu tabs are present', async ({ page }) => {
        const tabNames = await dashboardPage.getTabNames();
        expect(tabNames).toEqual(['EVERYONE', 'FRIENDS', 'MINE']);
    });

    test(`Each tab should show correct elements`, async ({ page }) => {
        const tabNames = await dashboardPage.getTabNames();
        for (const name of tabNames) {
            await dashboardPage.clickTabByName(name);
            const isFilterVisible = await dashboardPage.isFilterVisible();
            expect(isFilterVisible).toBe(true);

            const isTransactionListVisible = await dashboardPage.isTransactionListVisible();
            expect(isTransactionListVisible).toBe(true);
        }
    });
});



