const BasePage = require('./basePage');
const { baseURL } = require('../config/testConfig');

class DashboardPage extends BasePage {
    constructor(page) {
        super(page, baseURL);
        // Selectors
        this.logoutButton = page.locator('[data-test="sidenav-signout"]');
        this.everyoneTab = page.locator('[data-test="nav-public-tab"]');
        this.friendsTab = page.locator('[data-test="nav-contacts-tab"]');
        this.mineTab = page.locator('[data-test="nav-personal-tab"]');
        this.transactionList = page.locator('[data-test="transaction-list"]');
    }

    /**
     * Check if dashboard is fully loaded
     */
    async isHeaderVisible() {
        const results = await Promise.all([
            this.isVisible(this.page.locator('[data-test="app-name-logo"]')),
            this.isVisible(this.page.locator('[data-test="nav-top-new-transaction"]')),
            this.isVisible(this.page.locator('[data-test="nav-top-notifications-link"]')),
        ]);
        return results.every(Boolean);
    }

    /**
     * Check if side Navigation Panel is fully loaded
     */
    async isSideNavigationPanelVisible() {
        const results = await Promise.all([
            this.isVisible(this.page.locator('[data-test="sidenav"]')),
            this.isVisible(this.page.locator('[data-test="sidenav-user-balance"]')),
            this.isVisible(this.page.locator('[data-test="sidenav-home"]')),
            this.isVisible(this.page.locator('[data-test="sidenav-user-settings"]')),
            this.isVisible(this.page.locator('[data-test="sidenav-bankaccounts"]')),
            this.isVisible(this.page.locator('[data-test="sidenav-notifications"]')),
            this.isVisible(this.logoutButton),
        ]);
        return results.every(Boolean);
    }

    /**
     * Get menu items
     */
    async getTabNames() {
        const tabs = this.page.locator('[data-test$="-tab"]');
        const count = await tabs.count();

        if (count === 0) {
            console.warn('⚠️ getTabNames(): No tabs found on the page.');
        }
        const names = [];
        for (let i = 0; i < count; i++) {
            const text = await tabs.nth(i).innerText();
            names.push(text.trim());
        }

        return names;
    }

    /**
     * Click menu Items by name
     */
    async clickTabByName(name) {
        const dataTestMap = {
            'EVERYONE': 'nav-public-tab',
            'FRIENDS': 'nav-contacts-tab',
            'MINE': 'nav-personal-tab',
        };
        const dataTest = dataTestMap[name];
        if (!dataTest) {
            throw new Error(`Unknown tab name: ${name}`);
        }
        const tab = this.page.locator(`[data-test="${dataTest}"]`);
        await this.click(tab);

        await this.waitForElement('[data-test="transaction-list"]');
    }

    /**
     * Check if transactions list is visible
     */
    async isTransactionListVisible() {
        const locator = this.transactionList;
        const count = await this.transactionList.count();
        if (count === 0) {
            console.warn('⚠️ isTransactionListVisible(): No transaction list found on the page.');
            return false;
        }
        try {
            await locator.waitFor({ state: 'visible', timeout: 5000 });
            return true;
        } catch (e) {
            return false;
        }
    }

    /**
 * Check if menu items are visible
 */
    async isFilterVisible() {
        const results = await Promise.all([
            this.isVisible(this.page.locator('[data-test="transaction-list-filter-date-range-button"]')),
            this.isVisible(this.page.locator('[data-test="transaction-list-filter-amount-range-button"]')),
        ]);
        return results.every(Boolean);
    }

    /**
     * Check if logout button is visible
     */
    async isLogoutButtonVisible() {
        return await this.isVisible(this.logoutButton);
    }

    /**
     * Logout from dashboard
     */
    async logout() {
        // Click logout button
        await this.click(this.logoutButton);

        // Wait for logout button to disappear (sign of successful logout)
        try {
            await this.logoutButton.waitFor({ state: 'hidden', timeout: 5000 });
        } catch (e) {
            // If it doesn't disappear, try waiting for navigation
        }

        // Wait for page navigation to complete
        try {
            await this.page.waitForNavigation({ waitUntil: 'networkidle', timeout: 5000 }).catch(() => { });
        } catch (e) {
            // Navigation may not happen, that's ok
        }

        // Wait for page to load
        await this.waitForPageLoad();

        // Additional wait for DOM to settle after logout
        await this.page.waitForTimeout(500);
    }
}

module.exports = DashboardPage;
