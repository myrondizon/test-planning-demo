# /test-planning-demo

This branch will demonstrate basic software testing competencies of Myron Dizon. Herewith lies a demonstration of his test case writing, test design, test planning, and test automation with Playwright. 

----

# Scope
This branch provides a demonstration of testing activities on a public web application from Swag Labs: https://www.saucedemo.com/

# Approach
The test approach for this effort would be creating test cases for the login, page navigation, inventory, and checkout features of the web app. The test cases are written in the Gherkin format, then automated with Playwright and TypeScript. 

# Test Objectives
The test objective for this effort is to test the main user journey in the Swag Labs web application. As such:
- valid user should be able to login successfully; and
- clicking the hamburger icon should show the correct menu options;
- user should be able to sort products and add them to the cart; and
- user should be able to complete an order.

# Test Suites
Each automated test starts with the ID of the test case it covers, such as `LOGIN-1`.

| Test cases | IDs | Automated spec |
| --- | --- | --- |
| [Login](test-cases/login-tests.txt) | LOGIN-1 to LOGIN-7 | [login.spec.ts](playwright-tests/specs/login.spec.ts) |
| [Navigation](test-cases/navigation-tests.txt) | NAV-1 to NAV-4 | [navigation.spec.ts](playwright-tests/specs/navigation.spec.ts) |
| [Inventory](test-cases/inventory-tests.txt) | INV-1 to INV-3 | [inventory.spec.ts](playwright-tests/specs/inventory.spec.ts) |
| [Checkout](test-cases/checkout-tests.txt) | CHK-1 to CHK-4 | [checkout.spec.ts](playwright-tests/specs/checkout.spec.ts) |

# Project Structure
```
test-planning-demo
├── playwright-tests
│   ├── specs            what is tested, one file per feature
│   └── methods          reusable page actions, checks and test data
├── auth.setup.ts        signs in once and saves the session for the specs
├── playwright.config.ts
├── test-cases           test cases in Gherkin format
└── bug-reports          screenshots for the bug reports below
```

# Running the Tests
Requires [Node.js](https://nodejs.org/) 20 or later.

```
npm install
npx playwright install
npm test
```

| Command | What it does |
| --- | --- |
| `npm test` | runs every test in Chromium, Firefox and WebKit |
| `npm run test:chromium` | runs every test in Chromium only |
| `npm run test:ui` | opens Playwright's UI mode |
| `npm run report` | opens the last HTML report |

The tests also run in [GitHub Actions](.github/workflows/playwright.yml) on every push to master and every pull request.

# Design Notes
- **Sign-in happens once.** `auth.setup.ts` saves the session and the other specs reuse it. The login spec starts signed out.
- **Known bugs stay visible.** LOGIN-7 covers the error message bug reported below and is marked as an expected failure. When the bug is fixed, the test reports it.
- **No dependency on other sites.** The About link leads to saucelabs.com, so NAV-3 stubs that page.

----

# Bug Reports

### *Title*: X icon in the login input field looks clickable
*Description*: When the validation prompts appear in the input fields, the user might think that the user can click the x buttons to close the red validation prompts. The only clickable x button is at the red banner below the password input field.

#### *Steps to replicate*:
1. go to login page
2. input invalid username
3. input invalid password
4. click login button
5. click the x button in the input fields

*actual result*: the x-icon looks clickable
![alt text](bug-reports/input-icon-looks-clickable.jpg "X icon in the input fields")

### *Title*: Error message text does not fit inside error container
*Description*: When user inputs username and clicks login button, then error message appears. Yet the error message seems to overflow its container

#### *Steps to replicate*:
1. go to login page
2. input invalid username
3. click login button
4. click the x button in the input fields

*actual result*: the error message overflows its container
![alt text](bug-reports/error-message-overflow.jpg "Error message overflowing its container")

### *Title*: Clicking navigation menu option does not redirect to correct page
*Description*: When user opens hamburger menu and clicks "About", then user is directed to swag labs page

#### *Steps to replicate*:
1. login as existing user
2. click hamburger icon, side menu should open
3. click About

*actual result*: the user is redirected outside of the app to Swag Lab's page

Video capture: [video_capture.mp4](https://www.youtube.com/watch?v=dQw4w9WgXcQ)
