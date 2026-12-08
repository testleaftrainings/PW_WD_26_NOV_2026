# Playwright Page Object Model (POM) Project – Theory and Code Reference

## 1. Project overview

This document explains the uploaded `pw_nov_wd_pom` project. The project uses:

- Playwright Test
- TypeScript
- Page Object Model (POM)
- A `LoginPage` page class
- A login test that uses the page class
- Playwright configuration for Chromium and HTML reporting
- A GitHub Actions workflow for running tests in CI

The main POM flow in this project is:

1. The test opens the LeafTaps login page.
2. The test creates a `LoginPage` object and passes the Playwright `page` object to its constructor.
3. The `LoginPage` constructor identifies the username field, password field, and Login button.
4. The `login()` method enters the credentials and clicks Login.

## 2. Project folder structure

```text
pw_nov_wd_pom/
├── .github/
│   └── workflows/
│       └── playwright.yml
├── tests/
│   ├── pages/
│   │   └── LoginPage.ts
│   ├── testcases/
│   │   └── LoginTestcase.spec.ts
│   └── example.spec.ts
├── playwright.config.ts
├── package.json
└── package-lock.json
```

### Purpose of the important files

| File | Responsibility |
|---|---|
| `playwright.config.ts` | Defines where tests are located, browser projects, reporter, retries, workers, and shared browser settings |
| `tests/pages/LoginPage.ts` | Stores the login page locators and login-related actions |
| `tests/testcases/LoginTestcase.spec.ts` | Contains the test that opens the page and calls the page-object method |
| `tests/example.spec.ts` | Contains the default Playwright example tests |
| `package.json` | Lists project dependencies |
| `.github/workflows/playwright.yml` | Runs Playwright tests through GitHub Actions |

## 3. What is Page Object Model?

Page Object Model is a test automation design pattern. In this pattern, each application page or major page component is represented by a class.

The page class generally contains:

- Locators for elements on that page
- Methods that perform actions on those elements
- Page-specific operations that can be reused by multiple test cases

The test file focuses on the test flow, while the page class handles the page interactions.

### Without POM

A test may contain navigation, locators, and actions together:

```typescript
import { test } from "@playwright/test";

test("Login test", async ({ page }) => {
  await page.goto("https://leaftaps.com/opentaps/control/main");
  await page.getByRole("textbox", { name: "Username" }).fill("Demosalesmanager");
  await page.getByRole("textbox", { name: "Password" }).fill("crmsfa");
  await page.getByRole("button", { name: "Login" }).click();
});
```

If many tests repeat these actions, maintenance becomes difficult.

### With POM

The locators and login action are moved into `LoginPage.ts`. The test creates the page object and calls `login()`.

Benefits include:

- Reuse of page actions
- Less duplication in test files
- Easier maintenance when locators change
- Clear separation between test intent and UI implementation
- Better organization as the framework grows

## 4. Understanding `LoginPage.ts`

The project contains this page class:

```typescript
import { Locator, Page } from "@playwright/test";

export class LoginPage {
  page: Page;
  usernameField: Locator;
  passwordFiled: Locator;
  loginButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameField = this.page.getByRole("textbox", { name: "Username" });
    this.passwordFiled = this.page.getByRole("textbox", { name: "Password" });
    this.loginButton = this.page.getByRole("button", { name: "Login" });
  }

  async login() {
    await this.usernameField.fill("Demosalesmanager");
    await this.passwordFiled.fill("crmsfa");
    await this.loginButton.click();
  }
}
```

### 4.1 Importing `Locator` and `Page`

```typescript
import { Locator, Page } from "@playwright/test";
```

- `Page` is a Playwright type representing a browser tab or page.
- `Locator` is a Playwright type representing a way to find and interact with an element.
- These types help TypeScript validate the variables and method usage.

### 4.2 Exporting the class

```typescript
export class LoginPage {
```

- `class` defines a class.
- `LoginPage` is the class name.
- `export` makes the class available to other files.
- The test file imports this class to create an object.

### 4.3 Declaring page and locator properties

```typescript
page: Page;
usernameField: Locator;
passwordFiled: Locator;
loginButton: Locator;
```

These are properties of the `LoginPage` class.

| Property | Type | Purpose |
|---|---|---|
| `page` | `Page` | Holds the browser page passed from the test |
| `usernameField` | `Locator` | Identifies the Username textbox |
| `passwordFiled` | `Locator` | Identifies the Password textbox |
| `loginButton` | `Locator` | Identifies the Login button |

The uploaded project spells the property `passwordFiled`. A clearer spelling would be `passwordField`. If renaming it, update every reference consistently.

### 4.4 Understanding the constructor

```typescript
constructor(page: Page) {
  this.page = page;
  this.usernameField = this.page.getByRole("textbox", { name: "Username" });
  this.passwordFiled = this.page.getByRole("textbox", { name: "Password" });
  this.loginButton = this.page.getByRole("button", { name: "Login" });
}
```

A constructor is a special method that runs automatically when an object is created using `new`.

In this project:

- `page: Page` receives the Playwright page object from the test.
- `this.page = page` stores that object in the current `LoginPage` object.
- The remaining statements initialize the page's locators.
- `this` refers to the current object.

Example:

```typescript
const loginObj = new LoginPage(page);
```

When this statement runs, the constructor is called and the three locators are initialized.

### 4.5 Understanding the locators

```typescript
this.usernameField = this.page.getByRole("textbox", { name: "Username" });
this.passwordFiled = this.page.getByRole("textbox", { name: "Password" });
this.loginButton = this.page.getByRole("button", { name: "Login" });
```

The project uses Playwright's `getByRole()` locator.

- `getByRole("textbox", { name: "Username" })` locates the textbox with the accessible name Username.
- `getByRole("textbox", { name: "Password" })` locates the textbox with the accessible name Password.
- `getByRole("button", { name: "Login" })` locates the button with the accessible name Login.

Role-based locators are generally preferred because they represent how users and assistive technologies identify elements. The accessible name must match the actual application.

### 4.6 Understanding the `login()` method

```typescript
async login() {
  await this.usernameField.fill("Demosalesmanager");
  await this.passwordFiled.fill("crmsfa");
  await this.loginButton.click();
}
```

- `async` allows the method to use `await`.
- `fill()` enters a value into an input field.
- `click()` clicks the Login button.
- `await` waits for each asynchronous Playwright action to complete before continuing.

The method groups the complete login action into one reusable operation.

The uploaded project uses fixed credentials inside the page class. For a learning example this demonstrates the flow, but a maintained project should store credentials in environment variables or another approved secret store rather than committing them in source code.

## 5. Understanding `LoginTestcase.spec.ts`

The uploaded test is:

```typescript
import test from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";

test("Test to have login page methods", async ({ page }) => {
  await page.goto("https://leaftaps.com/opentaps/control/main");

  const loginObj = new LoginPage(page);
  await loginObj.login();
});
```

### 5.1 Importing Playwright Test

```typescript
import test from "@playwright/test";
```

This imports the Playwright `test` function used to declare a test.

### 5.2 Importing the page class

```typescript
import { LoginPage } from "../pages/LoginPage";
```

The relative path moves from the `testcases` folder to the `pages` folder and imports `LoginPage`.

### 5.3 Declaring the test and using the page fixture

```typescript
test("Test to have login page methods", async ({ page }) => {
```

- `test()` declares a test case.
- The callback is asynchronous.
- `{ page }` receives Playwright's built-in `page` fixture.
- Playwright provides the page fixture for the test; the test does not need to create a browser page manually.

### 5.4 Navigating to the application

```typescript
await page.goto("https://leaftaps.com/opentaps/control/main");
```

This navigates the browser page to the LeafTaps login URL.

### 5.5 Creating the page object

```typescript
const loginObj = new LoginPage(page);
```

This creates an object of the `LoginPage` class and passes the current test's page fixture into its constructor.

The constructor stores the page and initializes the locators.

### 5.6 Calling the page method

```typescript
await loginObj.login();
```

This calls the `login()` method from `LoginPage`. The method fills the username, fills the password, and clicks Login.

### 5.7 Test flow

```text
Playwright starts the test
        |
        v
Receives the page fixture
        |
        v
Navigates to the LeafTaps login URL
        |
        v
Creates LoginPage(page)
        |
        v
LoginPage constructor runs
        |
        +--> Stores the page
        +--> Initializes username locator
        +--> Initializes password locator
        +--> Initializes Login button locator
        |
        v
Calls login()
        |
        +--> Fills username
        +--> Fills password
        +--> Clicks Login
        |
        v
Test completes
```

## 6. Understanding `playwright.config.ts`

The project configuration includes:

| Setting | Project value | Meaning |
|---|---|---|
| `testDir` | `./tests` | Playwright searches for tests in the `tests` folder |
| `fullyParallel` | `true` | Allows test files and tests to run in parallel where applicable |
| `forbidOnly` | `!!process.env.CI` | Prevents accidental `.only` tests in CI |
| `retries` | `2` in CI, otherwise `0` | Retries failed tests in CI |
| `workers` | `1` in CI, otherwise default | Uses one worker in CI |
| `reporter` | `html` | Generates an HTML report |
| `trace` | `on-first-retry` | Captures a trace on the first retry |
| `headless` | `false` | Runs the browser with its UI visible |
| `projects` | `chromium` | Configures the Chromium browser project |

### 6.1 `defineConfig`

```typescript
import { defineConfig, devices } from "@playwright/test";
```

`defineConfig()` is used to define the Playwright configuration with TypeScript support. `devices` provides predefined browser/device configurations.

### 6.2 `testDir`

```typescript
testDir: "./tests",
```

Playwright looks for test files under the `tests` directory.

### 6.3 `fullyParallel`

```typescript
fullyParallel: true,
```

This enables parallel execution where Playwright's test organization and worker settings allow it. Parallel tests should not depend on shared mutable data.

### 6.4 CI-related settings

```typescript
forbidOnly: !!process.env.CI,
retries: process.env.CI ? 2 : 0,
workers: process.env.CI ? 1 : undefined,
```

- `process.env.CI` checks whether the CI environment variable is set.
- `!!` converts the value to a Boolean.
- The ternary operator chooses one value when the condition is true and another when it is false.
- In CI, the configuration prevents `.only`, enables two retries, and sets one worker.

### 6.5 HTML reporter

```typescript
reporter: "html",
```

This configures Playwright's HTML report.

### 6.6 Shared `use` options

```typescript
use: {
  trace: "on-first-retry",
  headless: false,
},
```

- `trace: "on-first-retry"` records a trace when a test is retried for the first time.
- `headless: false` opens the browser UI during execution.

### 6.7 Browser project

```typescript
projects: [
  {
    name: "chromium",
    use: { ...devices["Desktop Chrome"] },
  },
],
```

The active project is Chromium using the Desktop Chrome device settings. Firefox, WebKit, mobile, and branded browser examples are present as comments and are not active projects.

## 7. Understanding `package.json`

The uploaded `package.json` declares these development dependencies:

| Dependency | Purpose |
|---|---|
| `@playwright/test` | Playwright Test runner, fixtures, assertions, and browser automation APIs |
| `@types/node` | TypeScript type definitions for Node.js |

The package file currently has an empty `scripts` object. Tests can still be run using the Playwright CLI, for example:

```bash
npx playwright test
```

## 8. Understanding the GitHub Actions workflow

The project includes `.github/workflows/playwright.yml`.

Its workflow:

1. Runs on pushes and pull requests targeting `main` or `master`.
2. Uses an Ubuntu runner.
3. Checks out the repository.
4. Sets up Node.js using the current LTS version.
5. Installs dependencies using `npm ci`.
6. Installs Playwright browsers and system dependencies.
7. Runs `npx playwright test`.
8. Uploads the HTML report as an artifact when the workflow has not been cancelled.

This makes the test suite executable as part of a CI pipeline.

## 9. How to execute the project

Run these commands from the project root:

```bash
# Install dependencies from the lock file
npm ci

# Install the Chromium browser used by the configured project
npx playwright install chromium

# Run all tests
npx playwright test

# Run only the POM login test
npx playwright test tests/testcases/LoginTestcase.spec.ts

# Open the HTML report
npx playwright show-report
```

The project configuration sets `headless: false`, so the browser is configured to open visibly when tests run.

## 10. Important observations and improvement opportunities

The following points are observations about the uploaded code, not claims that these changes are already implemented.

### 10.1 Add an assertion

The current `LoginTestcase.spec.ts` performs the login actions but does not verify that login succeeded.

A test should verify an expected result, such as a known post-login heading or URL, based on the actual application behavior.

Example pattern (choose an assertion that matches the application):

```typescript
await expect(page).toHaveURL(/control/);
```

This is only an illustrative assertion; confirm the expected URL for the application before adopting it.

### 10.2 Improve the property spelling

The project uses `passwordFiled`. Prefer `passwordField` for readability and consistency.

### 10.3 Use access modifiers and `readonly` where suitable

The current properties have no explicit access modifier. In TypeScript, class members are public by default. A page object can make its implementation details private and immutable after initialization where appropriate.

### 10.4 Avoid hard-coded credentials

The login credentials are currently written directly in `LoginPage.ts`. Move credentials to environment variables or a secure secrets manager for real projects. Do not commit actual passwords to source control.

### 10.5 Consider separating navigation from actions

The test currently performs navigation, while the page object performs the login interaction. This is a valid simple arrangement. A larger framework may introduce a page-level navigation method or a shared base page, depending on the team's design.

### 10.6 Remove or retain example tests intentionally

`tests/example.spec.ts` contains the default Playwright example tests for `playwright.dev`. Since `testDir` is `./tests`, these tests are also discovered when the full suite runs. Keep them if they are required; otherwise remove them or move them outside the configured test directory.

### 10.7 Add a meaningful login verification

A successful click does not prove a successful login. Verify a reliable post-login element, URL, or application state.

## 11. Quick reference

| Concept | Where it appears | Purpose |
|---|---|---|
| Class | `LoginPage` | Represents the login page |
| Constructor | `constructor(page: Page)` | Receives the page and initializes locators |
| `this` | `this.page`, `this.usernameField` | Refers to the current object |
| TypeScript type | `Page`, `Locator` | Defines the expected types |
| Locator | `getByRole()` | Finds page elements |
| Async method | `async login()` | Groups asynchronous UI actions |
| `await` | `fill()`, `click()`, `goto()` | Waits for asynchronous actions |
| Object creation | `new LoginPage(page)` | Creates the page object |
| Import/export | `export class`, `import` | Shares the class between files |
| Fixture | `{ page }` | Provides the browser page to the test |
| Configuration | `playwright.config.ts` | Controls test execution |
| CI workflow | `playwright.yml` | Runs tests in GitHub Actions |

## 12. Practice activities

1. Explain why `LoginPage` is created as a separate class.
2. Explain what happens when `new LoginPage(page)` executes.
3. Identify the three locators in `LoginPage.ts`.
4. Explain why `Page` and `Locator` are imported from Playwright.
5. Add an assertion to verify a known successful login result.
6. Rename `passwordFiled` to `passwordField` throughout the page class.
7. Add a second test that reuses the same `LoginPage` class.
8. Explain what would happen if the username locator changed in the application and how POM helps update it in one place.

## 13. Trainer summary

This project demonstrates a basic Playwright TypeScript Page Object Model implementation. The `LoginPage` class stores the page reference, defines three locators, and exposes a reusable `login()` method. The test file navigates to the application, creates the page object, and invokes the login method. The Playwright configuration controls Chromium execution and HTML reporting, while GitHub Actions provides a CI execution workflow.

The most important learning point is the separation of responsibilities: the test describes the test flow, and the page object encapsulates the page-specific locators and actions.
