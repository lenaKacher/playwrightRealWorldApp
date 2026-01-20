const BasePage = require('./basePage');
const { baseURL } = require('../config/testConfig');

class NotificationsPage extends BasePage {
    constructor(page) {
        super(page, baseURL);
        // Selectors
        this.notificationsSideNavLink = page.locator('[data-test="sidenav-notifications"]');
        this.heading = page.getByRole('heading', { name: 'Notifications' });
        this.listOfNotifications = page.getByText('Notifications Lenore Luettgen');
    }

    /**
     * Check if dashboard is fully loaded
     */
    async areElementsVisible() {
        const results = await Promise.all([
            this.isVisible(this.heading),
            this.isVisible(this.listOfNotifications),
        ]);
        return results.every(Boolean);    }

}
module.exports = NotificationsPage;