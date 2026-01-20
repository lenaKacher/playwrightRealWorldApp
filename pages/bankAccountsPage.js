const BasePage = require('./basePage');
const { baseURL } = require('../config/testConfig');

class bankAccountsPage extends BasePage {
    constructor(page) {
        super(page, baseURL);
        // Selectors
        this.bankAccountsSideNavLink = page.locator('[data-test="sidenav-bankaccounts"]');
        this.addBankAccountButton = page.locator('[data-test="bankaccount-new"]');
        this.headling = page.getByRole('heading', { name: 'Bank Accounts' });
        this.listOfBankAccounts = page.getByText('Bank AccountsCreateMurazik');
        this.bankNameInput = page.locator('#bankaccount-bankName-input');
        this.routingNumberInput = page.locator('#bankaccount-routingNumber-input');
        this.accountNumberInput = page.locator('#bankaccount-accountNumber-input');
        this.saveButton = page.locator('[data-test="bankaccount-submit"]');
    }

    async verifyBankAccountElements() {
        const results = await Promise.all([
            this.isVisible(this.headling),
            this.isVisible(this.listOfBankAccounts),
            this.isVisible(this.addBankAccountButton),
        ]);
        return results.every(Boolean);
    }

    /**
     * Check if bankAccounts page is fully loaded
     */
    async verifyCreateBankAccountElements() {
        await this.click(this.addBankAccountButton);
        const results = await Promise.all([
            this.isVisible(this.bankNameInput),
            this.isVisible(this.routingNumberInput),
            this.isVisible(this.accountNumberInput),
            this.isVisible(this.saveButton),
        ]);
        return results.every(Boolean);
    }

    async openCreateBankAccountForm() {
        await this.click(this.addBankAccountButton);
        await this.waitForElement(this.bankNameInput);
    }

    async fillBankAccountForm(bankName, routingNumber, accountNumber) {
        await this.fillInput(this.bankNameInput, bankName);
        await this.fillInput(this.routingNumberInput, routingNumber);
        await this.fillInput(this.accountNumberInput, accountNumber);
    }

    async fillBankName(value) {
        await this.fillInput(this.bankNameInput, value);
    }

    async fillRoutingNumber(value) {
        await this.fillInput(this.routingNumberInput, value);
    }

    async fillAccountNumber(value) {
        await this.fillInput(this.accountNumberInput, value);
    }

}
module.exports = bankAccountsPage;