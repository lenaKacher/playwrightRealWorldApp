const BasePage = require('./basePage');
const { baseURL } = require('../config/testConfig');

class myAccountPage extends BasePage {
    constructor(page) {
        super(page, baseURL);
        // Selectors
        this.myAccountSideNavLink = page.locator('[data-test="sidenav-user-settings"]');
        this.firstNameInput = page.locator('#user-settings-firstName-input');
        this.lastNameInput = page.locator('#user-settings-lastName-input');
        this.emailInput = page.locator('#user-settings-email-input');
        this.phoneNumberInput = page.locator('#user-settings-phoneNumber-input');
        this.saveButton = page.locator('[data-test="user-settings-submit"]');
    }

    /**
     * Check if dashboard is fully loaded
     */
    async areCustomerDataFieldsVisible() {
        const results = await Promise.all([
            this.isVisible(this.firstNameInput),
            this.isVisible(this.lastNameInput),
            this.isVisible(this.emailInput),
            this.isVisible(this.phoneNumberInput)
        ]);
        return results.every(Boolean);
    }
    
}
module.exports = myAccountPage;