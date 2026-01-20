const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/loginPage');
const DashboardPage = require('../pages/dashboardPage');
const BankAccountsPage = require('../pages/bankAccountsPage');
const { testUsers } = require('../config/testConfig');

const TEST_CREDENTIALS = testUsers.validUser;

test.describe('Bank Accounts - positive Tests', () => {
    let loginPage;
    let dashboardPage;
    let bankAccountsPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        dashboardPage = new DashboardPage(page);
        bankAccountsPage = new BankAccountsPage(page);
        await loginPage.navigate();
        await loginPage.login(TEST_CREDENTIALS.username, TEST_CREDENTIALS.password);
        await dashboardPage.waitForPageLoad();
        await dashboardPage.navigateToSidebarLink(bankAccountsPage.bankAccountsSideNavLink);
    });

    test('Verify Bank Accounts elements are visible', async ({ page }) => {
        await bankAccountsPage.verifyBankAccountElements();
    });

    test('Verify Create Bank Account elements are visible', async ({ page }) => {
        await bankAccountsPage.verifyCreateBankAccountElements();
    });

    test('Should accept valid values while creatin a bank account', async ({ page }) => {
        await bankAccountsPage.openCreateBankAccountForm();
        await bankAccountsPage.fillBankAccountForm('Test Bank', '123456789', '123456789');
        await expect(bankAccountsPage.saveButton).toBeEnabled();
    });
});

test.describe('Bank Accounts - negative Tests', () => {
    let loginPage;
    let dashboardPage;
    let bankAccountsPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        dashboardPage = new DashboardPage(page);
        bankAccountsPage = new BankAccountsPage(page);
        await loginPage.navigate();
        await loginPage.login(TEST_CREDENTIALS.username, TEST_CREDENTIALS.password);
        await dashboardPage.waitForPageLoad();
        await dashboardPage.navigateToSidebarLink(bankAccountsPage.bankAccountsSideNavLink);
    });

    test(`Should reject invalid account number (8 digits)`, async ({ page }) => {
        await bankAccountsPage.openCreateBankAccountForm();
        await bankAccountsPage.fillBankName('Test Bank');
        await bankAccountsPage.fillAccountNumber('12345678');
        await bankAccountsPage.fillRoutingNumber('123456789');
        await expect(bankAccountsPage.saveButton).toBeDisabled();
    });

    const invalidInputsRoutingNumber = [
        '12345678',
        '1234567890',
    ];
    for (const value of invalidInputsRoutingNumber) {
        test(`Should reject invalid routing number "${value}"`, async ({ page }) => {
            await bankAccountsPage.openCreateBankAccountForm();
            await bankAccountsPage.fillBankName('Test Bank');
            await bankAccountsPage.fillRoutingNumber(value);
            await bankAccountsPage.fillAccountNumber('123456789');
            await expect(bankAccountsPage.saveButton).toBeDisabled();
        });
    }

    const combinations = [
        { name: 'Only bank name', bank: 'Test Bank', routing: '', account: '' },
        { name: 'Only routing number', bank: '', routing: '123456789', account: '' },
        { name: 'Only account number', bank: '', routing: '', account: '987654321' },
        { name: 'Bank name + routing', bank: 'Test Bank', routing: '123456789', account: '' },
        { name: 'Bank name + account', bank: 'Test Bank', routing: '', account: '987654321' },
        { name: 'Routing + account', bank: '', routing: '123456789', account: '987654321' },
    ];

    for (const combo of combinations) {
        test(`Should disable Save when form incomplete: ${combo.name}`, async ({ page }) => {
            await bankAccountsPage.openCreateBankAccountForm();
            if (combo.bank) {
                await bankAccountsPage.fillBankName(combo.bank);
            }
            if (combo.routing) {
                await bankAccountsPage.fillRoutingNumber(combo.routing);
            }
            if (combo.account) {
                await bankAccountsPage.fillAccountNumber(combo.account);
            }

            await expect(bankAccountsPage.saveButton).toBeDisabled();
        });
    }
});
