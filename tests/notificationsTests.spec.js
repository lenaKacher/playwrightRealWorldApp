const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/loginPage');
const DashboardPage = require('../pages/dashboardPage');
const NotificationsPage = require('../pages/notificationsPage');
const { testUsers } = require('../config/testConfig');

const TEST_CREDENTIALS = testUsers.validUser;

test.describe('Notifications Tests', () => {
    let loginPage;
    let dashboardPage;
    let notificationsPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        dashboardPage = new DashboardPage(page);
        notificationsPage = new NotificationsPage(page);
        await loginPage.navigate();
        await loginPage.login(TEST_CREDENTIALS.username, TEST_CREDENTIALS.password);
        await dashboardPage.waitForPageLoad();
        await dashboardPage.navigateToSidebarLink(notificationsPage.notificationsSideNavLink);
    });

        test('Verify notifications are displayed', async ({ page }) => {
        await notificationsPage.areElementsVisible();
    });
});