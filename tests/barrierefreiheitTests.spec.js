import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test ('Barrierefreiheitstest der Dashboard-Seite', async ({ page }) => {
    // Navigiere zur Dashboard-Seite
    await page.goto('https://example.com/dashboard');
    const accessibilityScan = await new AxeBuilder({ page }).analyze();

    await testInfo().attach('accessibility-report', {
        body: JSON.stringify(accessibilityScan, null, 2),
        contentType: 'application/json'
    }); 
});

