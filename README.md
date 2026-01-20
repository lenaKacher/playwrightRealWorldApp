# PlayWright Test Automation - Real World App

A modern, well-structured Playwright test suite using Page Object Model (POM) pattern.

## Project Structure

```
├── pages/
│   ├── basePage.js           # Base class with common functionality
│   └── frontendPage.js       # Frontend page object
├── tests/
│   ├── smokeTests.spec.js    # Smoke tests
│   └── loginTests.spec.js    # Login tests
├── config/
│   └── testConfig.js         # Test configuration and constants
├── screenshots/              # Auto-generated screenshots
├── test-results/             # Test results and reports
├── playwright.config.js      # Playwright configuration
└── package.json
```

## Installation

```bash
npm install
```

## Running Tests

### Run all tests
```bash
npm test
```

### Run specific test file
```bash
npm run test:smoke
npm run test:login
```

### Debug mode (with Playwright Inspector)
```bash
npm run test:debug
npm run test:smoke:debug
npm run test:login:debug
```

### UI Mode (visual test runner)
```bash
npm run test:ui
```

### Headed mode (see browser)
```bash
npm run test:headed
```

## View Test Results

### Open HTML Report
```bash
npx playwright show-report
```

## Best Practices Implemented

1. **Page Object Model (POM)**
   - BasePage: Common functionality for all pages
   - FrontendPage: Specific page implementation
   - Centralized selectors and methods

2. **Code Organization**
   - Separated concerns (pages, tests, config)
   - Reusable methods in BasePage
   - Configuration in separate file

3. **Error Handling**
   - Try-catch blocks for debugging
   - Multiple verification strategies
   - Informative console logs

4. **Debugging Tools**
   - Built-in inspector support
   - Screenshot capture on failures
   - Video recording on failures
   - HTML reports with traces

5. **Waits and Synchronization**
   - Proper wait strategies
   - Navigation waits
   - Element visibility checks

6. **Test Data**
   - Centralized test credentials
   - Configuration constants
   - Easy to maintain

## Adding New Tests

1. Create a new page object extending BasePage:
```javascript
const BasePage = require('./basePage');

class NewPage extends BasePage {
  constructor(page) {
    super(page, 'https://example.com');
    this.selector = '#id';
  }

  async myMethod() {
    // Your implementation
  }
}

module.exports = NewPage;
```

2. Create test file:
```javascript
const { test, expect } = require('@playwright/test');
const NewPage = require('../pages/newPage');

test.describe('New Tests', () => {
  let newPage;

  test.beforeEach(async ({ page }) => {
    newPage = new NewPage(page);
    await newPage.navigate();
  });

  test('My test', async () => {
    // Your test
  });
});
```

## Available BasePage Methods

- `navigate()` - Navigate to base URL
- `waitForPageLoad()` - Wait for page to fully load
- `getPageTitle()` - Get page title
- `getPageURL()` - Get current URL
- `isPageLoaded()` - Check if page is fully loaded
- `getBodyContent()` - Get body text content
- `hasVisibleContent()` - Check if body is visible
- `fillInput(selector, value)` - Fill input field
- `click(selector)` - Click element
- `getText(selector)` - Get element text
- `isVisible(selector)` - Check if element is visible
- `getAllText(selector)` - Get all text from elements
- `waitForElement(selector)` - Wait for element to be visible
- `inspectPageElements()` - Debug: Show all buttons, links, inputs
- `debugPageContent()` - Debug: Show page content
- `takeScreenshot(filename)` - Take screenshot

## Troubleshooting

### Tests fail to find elements
Run with debug mode and use `inspectPageElements()` to see available elements:
```bash
npm run test:login:debug
```

### Timeouts
Increase timeout in `config/testConfig.js` or use:
```javascript
await frontendPage.waitForElement(selector, 15000);
```

### Element not visible
Use `waitForElement()` before interaction:
```javascript
await frontendPage.waitForElement(selector);
await frontendPage.click(selector);
```

## CI/CD Integration

Set CI environment variable:
```bash
set CI=true
npm test
```

This enables:
- Headless mode
- Screenshot on failure
- Video recording
- Retry logic
