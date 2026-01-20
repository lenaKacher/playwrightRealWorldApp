const BasePage = require('./basePage');
const { baseURL } = require('../config/testConfig');

class LoginPage extends BasePage {
  constructor(page) {
    super(page, baseURL);
    // Selectors
    this.usernameInput = page.locator('#username');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.locator('[data-test="signin-submit"]');
    this.logoutButton = page.locator('[data-test="sidenav-signout"]');
    this.fullNameLabel = page.locator('[data-test="sidenav-user-full-name"]');
    this.userNameLabel = page.locator('[data-test="sidenav-username"]');
    this.errorMessage = page.locator('[data-test="signin-error"]');
  }

  /**
   * Login with username and password
   */
  async login(username, password) {
    await this.fillInput(this.usernameInput, username);
    await this.fillInput(this.passwordInput, password);

    // Click login button with navigation wait
    await Promise.all([
      this.waitForNavigation(),
      this.click(this.loginButton)
    ]);

    // Wait for page to fully load after login
    await this.waitForPageLoad();
    await this.page.waitForTimeout(1000);
  }

  /**
   * Check if user is logged in using multiple strategies
   */
  async isLoggedIn() {
    // Check for logout button
    return await this.isVisible(this.logoutButton);
  }

  /**
   * Get full name (display name) of logged-in user
   */
  async getFullName() {
    try {
      const fullName = await this.getText(this.fullNameLabel);
      if (fullName && fullName.trim()) {
        return fullName.trim().replace(/\s+/g, ' ');
      }
      return null;
    } catch (error) {
      console.log('Error getting full name:', error.message);
      return null;
    }
  }

  /**
   * Get username (login username) of logged-in user
   */
  async getUsername() {
    try {
      const username = await this.getText(this.userNameLabel);
      if (username && username.trim()) {
        // Remove @ symbol if present
        return username.trim().replace(/[@\s+]/g, '');
      }
      return null;
    } catch (error) {
      console.log('Error getting username:', error.message);
      return null;
    }
  }

  /**
   * Get logged-in username using multiple strategies (for backward compatibility)
   */
  async getLoggedInUsername() {
    try {
      // Try to get username first
      const username = await this.getUsername();
      if (username) return username;

      // Fallback to full name
      const fullName = await this.getFullName();
      if (fullName) return fullName;

      console.log('Could not find username or full name');
      return null;
    } catch (error) {
      console.log('Error getting logged in username:', error.message);
      return null;
    }
  }

  /**
   * Debug user info
   */
  async debugUserInfo() {
    const buttons = await this.getAllText('button');
    const links = await this.getAllText('a');
    const allText = await this.getBodyContent();

    console.log('=== DEBUG: User Info ===');
    console.log('Buttons:', buttons.slice(0, 10));
    console.log('Links:', links.slice(0, 10));
    console.log('Page text (first 1000 chars):', allText.substring(0, 1000));

    return { buttons, links, pageText: allText };
  }
}

module.exports = LoginPage;
