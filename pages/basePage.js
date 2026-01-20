/**
 * BasePage - Base class for all page objects
 * Contains common methods and functionality used across all pages
 */
class BasePage {
    constructor(page, baseURL = '') {
        this.page = page;
        this.baseURL = baseURL;
    }

    resolveLocator(selectorOrLocator) {
        return typeof selectorOrLocator === 'string'
            ? this.page.locator(selectorOrLocator)
            : selectorOrLocator;
    }

    /**
     * Navigate to the base URL
     */
    async navigate() {
        await this.page.goto(this.baseURL);
        await this.waitForPageLoad();
    }

    async navigateToSidebarLink(sidebarLinkLocator) {
        await this.click(sidebarLinkLocator);
        await this.waitForPageLoad();
    }

    /**
     * Wait for page to fully load
     */
    async waitForPageLoad() {
        await this.page.waitForLoadState('networkidle');
        await this.page.waitForLoadState('domcontentloaded');
    }

    /**
     * Get page HTML content
     */
    async getPageHTML() {
        return await this.page.content();
    }

    /**
     * Fill input field by selector
     */
    async fillInput(selectorOrLocator, value) {
        const field = this.resolveLocator(selectorOrLocator);
        await field.waitFor({ state: 'visible' });
        await field.fill(value);
    }

    async click(selectorOrLocator) {
        const element = this.resolveLocator(selectorOrLocator);
        await element.waitFor();
        await element.click();
    }

    /**
     * Get text content of element
     */
    async getText(selectorOrLocator) {
        const locator = this.resolveLocator(selectorOrLocator);
        return await locator.textContent();
    }

    /**
     * Check if element is visible
     */
    async isVisible(selectorOrLocator) {
        try {
            const locator = this.resolveLocator(selectorOrLocator);

            // First check if element exists (fast)
            const count = await locator.count();
            if (count === 0) {
                return false;
            }

            // Element exists - check if visible with timeout
            try {
                await locator.first().waitFor({ state: 'visible', timeout: 2000 });
                return true;
            } catch (e) {
                return false;
            }
        } catch (e) {
            return false;
        }
    }

    /**
     * Get all text contents from elements matching selector
     */
    async getAllText(selectorOrLocator) {
        const locator = this.resolveLocator(selectorOrLocator);
        return await locator.allTextContents();
    }

    /**
     * Wait for element to be visible
     */
    async waitForElement(selectorOrLocator, timeout = 5000) {
        const element = this.resolveLocator(selectorOrLocator);
        await element.waitFor({ state: 'visible', timeout });
    }

    /**
     * Wait for navigation
     */
    async waitForNavigation() {
        await Promise.all([
            this.page.waitForNavigation({ waitUntil: 'networkidle' }).catch(() => { }),
        ]);
    }

    /**
        * Get visible text content of the <body> element
    */
    async getBodyContent() {
        return await this.page.innerText('body');
    }

    async getPageHTML() {
        return await this.page.content(); // возвращает всю страницу как HTML
    }

    /**
     * Inspect all elements on page - useful for debugging
     */
    async inspectPageElements() {
        const buttons = await this.getAllText('button');
        const links = await this.getAllText('a');
        const inputs = await this.getAllText('input');

        console.log('=== Page Elements ===');
        console.log('Buttons:', buttons.slice(0, 10));
        console.log('Links:', links.slice(0, 10));
        console.log('Inputs:', inputs.slice(0, 10));

        return { buttons, links, inputs };
    }

    /**
     * Take screenshot
     */
    async takeScreenshot(filename) {
        await this.page.screenshot({ path: `./screenshots/${filename}.png`, fullPage: true });
    }

    /**
     * Get all page text for debugging
     */
    async debugPageContent() {
        const content = await this.getBodyContent();
        console.log('=== Page Content ===');
        console.log(content.substring(0, 1000));
        return content;
    }
}

module.exports = BasePage;
