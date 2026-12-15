# Cucumber + Playwright Framework – Technical Notes and Theory

## 1. Overview

This reference combines the uploaded `Cucumber_WD_Nov` project with the two additional Playwright programs supplied in the conversation:

1. Persistent browser context – session management.
2. Geolocation simulation – browser location and permission handling.

The uploaded project is a hybrid automation setup using:

- **Playwright** for browser automation.
- **Cucumber** for Behaviour-Driven Development (BDD).
- **TypeScript** as the programming language.
- **Page Object Model (POM)** as the design pattern.

The repository also contains standalone Playwright Test examples. Therefore, it has both Cucumber-based tests and Playwright Test-runner tests.

---

## 2. Important Testing Concepts

### 2.1 What is automation testing?

Automation testing uses scripts and tools to execute test steps, compare actual results with expected results, and report whether the application behaves correctly.

**Example:** Open the Leaftaps login page, enter valid credentials, click Login, and verify that the user reaches the expected page.

### 2.2 What is Playwright?

Playwright is a browser automation library that can automate Chromium, Firefox, and WebKit. It provides browser, context, page, locator, action, and assertion APIs.

In this project, Playwright is used to:
- Launch Chromium.
- Create a browser context and page.
- Navigate to Leaftaps.
- Locate fields and buttons.
- Enter credentials and click Login.

### 2.3 What is Cucumber?

Cucumber is a BDD tool. It allows test scenarios to be written in Gherkin, a human-readable language using keywords such as `Feature`, `Background`, `Scenario`, `Scenario Outline`, `Given`, `When`, `Then`, and `Examples`.

**Why use Cucumber?**
- Makes scenarios readable to technical and non-technical stakeholders.
- Separates business-readable scenarios from automation implementation.
- Encourages collaboration between QA, developers, and business teams.
- Supports reusable step definitions.

### 2.4 What is Gherkin?

Gherkin is the syntax used to describe behaviour.

| Keyword | Purpose |
|---|---|
| `Feature` | Describes the functionality under test |
| `Background` | Steps executed before each scenario in that feature |
| `Scenario` | One test case |
| `Scenario Outline` | A parameterized scenario executed for each Examples row |
| `Examples` | Supplies test data to a Scenario Outline |
| `Given` | Establishes a precondition |
| `When` | Describes an action |
| `Then` | Describes an expected outcome |
| `And` / `But` | Adds steps to the current context |

### 2.5 What is Page Object Model?

Page Object Model is a design pattern in which page-specific locators and actions are grouped into page classes.

Benefits:
- Reduces duplicated locator definitions.
- Separates page interaction logic from test flow.
- Makes maintenance easier when the UI changes.
- Improves readability and reuse.

The uploaded `src/pages/Login_Page.ts` defines a `LoginPage` class with username, password, and Login button locators.

---

## 3. Framework Architecture

### 3.1 High-level flow

```text
Feature file (Gherkin)
        |
        v
Cucumber runner / cucumber.js
        |
        v
Step definitions (login.steps.ts)
        |
        v
Playwright Browser / Context / Page
        |
        v
Application under test (Leaftaps)
```

The POM layer is intended to sit between the step definitions and the page elements:

```text
Step definitions
       |
       v
LoginPage (POM)
       |
       v
Playwright Locators and Actions
       |
       v
Leaftaps Login Page
```

In the uploaded implementation, the standalone Playwright test uses the `LoginPage` class. The Cucumber step definitions currently locate elements directly rather than using that page object.

### 3.2 Project structure

```text
Cucumber_WD_Nov/
├── .github/
│   └── workflows/
│       └── playwright.yml
├── cucumber.js
├── package.json
├── playwright.config.ts
├── tsconfig.json
├── src/
│   ├── features/
│   │   └── login.feature
│   ├── pages/
│   │   └── Login_Page.ts
│   └── steps/
│       └── login.steps.ts
└── tests/
    ├── example.spec.ts
    └── Login.spec.ts
```

The archive also includes `Agenda.yml`, `test-results`, and a large `node_modules` directory. `node_modules` contains installed dependencies and is not normally committed to source control.

### 3.3 package.json

The uploaded scripts are:

```json
{
  "scripts": {
    "test:cucumber": "cucumber-js src/features/**/*.feature",
    "test:login": "cucumber-js src/features/login.feature",
    "test:dry": "cucumber-js src/features/login.feature --dry-run"
  }
}
```

Run them with:

```bash
npm run test:cucumber
npm run test:login
npm run test:dry
```

- `test:cucumber`: runs feature files matched by the configured path.
- `test:login`: runs the login feature.
- `test:dry`: asks Cucumber to load and match steps without executing the step-definition code.

The package dependencies include Cucumber, Playwright, Playwright Test, TypeScript, and ts-node.

### 3.4 cucumber.js

Uploaded configuration:

```javascript
module.exports = {
  default: {
    requireModule: ["ts-node/register"],
    require: [
      "src/steps/**/*.ts",
      "src/support/**/*.ts"
    ],
    format: ["progress"],
    publishQuiet: true
  }
};
```

Explanation:
- `requireModule`: registers ts-node so Cucumber can load TypeScript files.
- `require`: loads step-definition and support files.
- `format`: displays execution progress in the terminal.
- `publishQuiet`: suppresses the Cucumber publish notice.

The configuration refers to `src/support/**/*.ts`, but no support file was present in the inspected project files. This is a suitable location for shared hooks and world/context setup if those are added.

### 3.5 TypeScript configuration

The uploaded `tsconfig.json` configures:
- `target: ES2020`: JavaScript output target.
- `module: CommonJS`: module format.
- `moduleResolution: Node`: Node-style module resolution.
- `strict: true`: enables strict TypeScript checks.
- `esModuleInterop: true`: improves interoperability with CommonJS modules.
- `skipLibCheck: true`: skips checking declaration files in dependencies.
- `types: ["node"]`: includes Node.js type definitions.
- `include`: includes TypeScript files under `src`.

### 3.6 Playwright configuration

The uploaded `playwright.config.ts` sets:
- `testDir: './tests'`
- `fullyParallel: true`
- CI-only retries and one worker.
- HTML reporter.
- `trace: 'on-first-retry'`
- `headless: false`
- Chromium project enabled.

**Important:** `playwright.config.ts` configures the Playwright Test runner. It does not automatically configure Cucumber's browser lifecycle. Cucumber is launched separately through `cucumber-js`.

---

## 4. Login Feature – Gherkin and Parameterization

Uploaded feature file:

```gherkin
Feature: Login function of Leaftaps application

Background:
  Given The user launched the browser and load the url

Scenario Outline: Login with Valid credentials
  Given The user Entered the username as "<username>"
  Given The user Entered the password as "<password>"
  When The user Clicked on the Login button
  Then The User should be loggedin to the application

Examples:
  | username         | password |
  | Demosalesmanager | crmsfa   |
  | DemoCSR          | crmsfa   |
  | DemoCSR2         | crmsfa   |

Scenario: Login with InValid credentials
  Given The user Entered the username as "Demo"
  Given The user Entered the password as "crm"
  When The user Clicked on the Login button
  Then The User should get error message
```

### 4.1 Feature

`Feature` identifies the application capability being tested: Leaftaps login.

### 4.2 Background

The Background launches the browser and navigates to the application before each scenario in this feature. It runs before each Scenario Outline example as well as before the invalid-login scenario.

### 4.3 Scenario Outline and Examples

A Scenario Outline is used when the same test steps need to run with multiple data sets.

In this example, Cucumber substitutes:
- `<username>` with the username from the current Examples row.
- `<password>` with the password from the current Examples row.

Three Examples rows mean three executions of the valid-login scenario.

### 4.4 Parameterized step definitions

The uploaded step definition uses Cucumber's `{string}` expression:

```typescript
Given("The user Entered the username as {string}",
  async function (username: string) {
    await page.getByRole("textbox", { name: "Username" }).fill(username);
  }
);
```

The same step definition handles all supplied usernames. The password step follows the same pattern.

**Why parameterize?** One reusable implementation can accept different data instead of creating a separate step definition for every credential.

### 4.5 `Given` repeated versus `And`

Both of the following express the steps:

```gherkin
Given the user enters a username
Given the user enters a password
```

```gherkin
Given the user enters a username
And the user enters a password
```

`And` improves natural-language flow. It does not create a different type of execution.

---

## 5. Step Definitions – Current Implementation

The uploaded `src/steps/login.steps.ts` imports:

```typescript
import { Given, When, Then } from "@cucumber/cucumber";
import { chromium, Browser, Page } from "playwright";
```

It declares shared variables:

```typescript
let browser: Browser;
let page: Page;
```

### 5.1 Browser launch

```typescript
browser = await chromium.launch({ headless: false });
const context = await browser.newContext();
page = await context.newPage();
```

- `chromium.launch()` launches the browser process.
- `browser.newContext()` creates an isolated browser context.
- `context.newPage()` creates a tab/page inside that context.

### 5.2 Navigation

```typescript
await page.goto(
  "https://leaftaps.com/opentaps/control/main",
  { timeout: 10000 }
);
```

`page.goto()` navigates to the URL. The timeout is in milliseconds.

### 5.3 Locators and actions

```typescript
await page.getByRole("textbox", { name: "Username" }).fill(username);
await page.getByRole("textbox", { name: "Password" }).fill(password);
await page.getByRole("button", { name: "Login" }).click();
```

- `getByRole()` locates elements by accessible role and name.
- `fill()` enters text into an input.
- `click()` clicks the button.

### 5.4 Current validation limitation

The uploaded `Then` implementations only print messages:

```typescript
Then("The User should be loggedin to the application", async function () {
  console.log("The user logged in the application");
});
```

A console message does not verify that login succeeded. A proper test should assert a real application outcome, such as a known heading, URL, or authenticated element.

Similarly, the invalid-login step currently prints a message but does not inspect the actual error message. The current step code therefore does not yet prove either expected result.

### 5.5 Browser cleanup limitation

The current step definitions launch a browser in the Background but do not close it after each scenario. A Cucumber `After` hook can close the browser/context after a scenario. The exact lifecycle design should be chosen consistently, especially if scenarios run in parallel.

---

## 6. Page Object Model in the Uploaded Project

File: `src/pages/Login_Page.ts`

```typescript
import { Page, Locator } from "@playwright/test";

export class LoginPage {
  page: Page;
  username: Locator;
  password: Locator;
  loginButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.username = this.page.getByRole("textbox", { name: "Username" });
    this.password = this.page.getByRole("textbox", { name: "Password" });
    this.loginButton = this.page.getByRole("button", { name: "Login" });
  }

  async login() {
    await this.username.fill("Demosalesmanager");
    await this.password.fill("crmsfa");
    await this.loginButton.click();
  }
}
```

### Explanation

- `Page` represents the browser tab.
- `Locator` represents a query for an element.
- The constructor receives the page and initializes the locators.
- `login()` groups the login actions into one reusable method.

**Observation:** This page object hardcodes one valid credential pair. The Cucumber steps, by contrast, accept parameterized values. To reuse this POM with multiple credentials, the method could accept username and password parameters.

The uploaded standalone `tests/Login.spec.ts` imports and uses this page object. The Cucumber step definitions do not currently instantiate it.

---

## 7. Standalone Playwright Test Runner versus Cucumber

The project contains two test styles.

| Area | Playwright Test | Cucumber |
|---|---|---|
| Test syntax | TypeScript/JavaScript test files | Gherkin feature files |
| Test declaration | `test()` | `Scenario` / `Scenario Outline` |
| Assertions | `expect()` | Assertions can be used inside step definitions |
| Execution | `npx playwright test` | `npx cucumber-js` or npm script |
| Browser setup | Fixtures such as `{ page }` | Must be managed through Cucumber hooks/world or shared setup |
| Main purpose | Test automation runner | BDD scenario authoring and execution |

The uploaded `tests/example.spec.ts` and `tests/Login.spec.ts` are Playwright Test tests. The `.feature` file and `login.steps.ts` are Cucumber tests.

Do not assume that Cucumber scenarios are run by `playwright.config.ts`; the two runners are separate in this project.

---

# Part II – Persistent Browser Context Program

## 8. What is a Browser Context?

A browser context is an isolated browser session. It separates cookies, local storage, session storage, and other session-related state from other contexts.

A normal context created with `browser.newContext()` is generally temporary. When it is closed, that context's in-memory session state is not retained as a reusable user profile.

## 9. What is Persistent Context?

A persistent browser context uses a user-data directory on disk. Browser profile data can remain in that directory after the browser closes. When the same directory is used again, the browser may reuse saved cookies and other persistent profile state.

In Playwright, it is created with:

```typescript
const context = await chromium.launchPersistentContext(
  "./user-data",
  {
    headless: false,
    viewport: {
      width: 1280,
      height: 720
    }
  }
);
```

### Why use persistent context?

Potential use cases:
- Reuse a logged-in browser profile between runs.
- Test applications that retain authentication in persistent cookies or local storage.
- Test browser-profile preferences.
- Reduce repeated manual sign-in during a controlled local test workflow.

**Important:** Persistence is not a guarantee that every application session will survive. The application may expire its session, require reauthentication, use session-only storage, or invalidate tokens. Browser profile state can also be affected by server-side logout and security rules.

## 10. Persistent Context Program – Code Explanation

### 10.1 Imports

```typescript
import { test, expect, chromium } from "@playwright/test";
```

- `test`: declares the Playwright test.
- `expect`: performs assertions.
- `chromium`: launches the Chromium browser.

### 10.2 Launch a persistent context

```typescript
const context = await chromium.launchPersistentContext(
  "./user-data",
  {
    headless: false,
    viewport: {
      width: 1280,
      height: 720
    }
  }
);
```

- `./user-data` is the user-data directory.
- `headless: false` opens a visible browser.
- `viewport` sets the browser page viewport dimensions.

The directory is a browser profile directory. Do not launch multiple browser instances against the same user-data directory at the same time. Keep it out of source control if it contains personal or authenticated state.

### 10.3 Reuse or create a page

```typescript
const page = context.pages()[0] || await context.newPage();
```

- `context.pages()` returns pages already open in the context.
- `[0]` selects the first page.
- If there is no page, `newPage()` creates one.

### 10.4 Navigate to the inventory URL

```typescript
await page.goto("https://www.saucedemo.com/inventory.html");
```

The test navigates directly to the inventory URL.

### 10.5 Check whether login is required

```typescript
const username = page.locator('[data-test="username"]');

if (await username.isVisible().catch(() => false)) {
  // Login
} else {
  // Assume an existing session is available
}
```

- `locator()` identifies the username field.
- `isVisible()` checks whether the element is visible.
- `.catch(() => false)` converts a rejected visibility check into `false`.

The code treats a visible username field as a sign that login is required.

**Reliability note:** This is a simple demonstration, not a complete authentication-state check. If the locator check fails for a reason other than the field being absent, the catch also returns `false`. A more robust test should inspect the current URL and/or a known authenticated page element, and handle navigation or loading states deliberately.

### 10.6 Enter credentials

```typescript
await username.fill("standard_user");
await page.locator('[data-test="password"]').fill("secret_sauce");
await page.locator('[data-test="login-button"]').click();
```

The test fills the SauceDemo username and password and clicks Login.

### 10.7 Validate login

```typescript
await expect(page).toHaveURL(/inventory/);
await expect(page.locator(".title")).toHaveText("Products");
```

- `toHaveURL(/inventory/)` verifies that the current URL matches the inventory pattern.
- `toHaveText("Products")` verifies the page title element's text.

These assertions provide evidence that the expected inventory page is displayed.

### 10.8 Close the context

```typescript
await context.close();
```

This closes the persistent context and browser. The profile directory remains on disk, allowing a later run to attempt to reuse its saved browser state.

### 10.9 Important execution consideration

The first execution may require login. A later execution may reuse the saved state if the application session is still valid and stored in persistent browser data.

The test should not assume that a second run will always bypass login; this depends on the application's authentication implementation and session validity.

---

# Part III – Geolocation Program

## 11. What is Geolocation?

Geolocation is a browser capability that allows a website to request the user's geographic coordinates, typically latitude and longitude.

A browser normally asks for permission before exposing the location. Playwright can simulate a location and grant the required permission to a browser context.

### Why test geolocation?

Examples:
- Verify a location-based service displays the correct region.
- Test delivery or service availability by location.
- Verify region-specific content.
- Test map or nearby-location functionality.
- Test how an application behaves when location permission is granted or denied.

## 12. Geolocation Program – Code Explanation

### 12.1 Imports

```typescript
import { test, expect } from "@playwright/test";
```

`test` defines the test and `expect` verifies the returned coordinates.

### 12.2 Configure geolocation

```typescript
test.use({
  geolocation: {
    latitude: 1.4613183,
    longitude: -26.2559297
  },
  permissions: ["geolocation"]
});
```

- `geolocation` configures the simulated browser coordinates.
- `latitude` is the north/south coordinate.
- `longitude` is the east/west coordinate.
- `permissions: ["geolocation"]` grants the page permission to access geolocation.

`test.use()` applies these options to tests in the relevant Playwright test scope.

### 12.3 Navigate to the application

```typescript
await page.goto("http://leaftaps.com/opentaps/control/main");
```

This opens the Leaftaps page. The page must actually request geolocation for the browser geolocation API to be exercised.

### 12.4 Read the browser's geolocation

```typescript
const location = await page.evaluate(() =>
  new Promise<any>((resolve) => {
    navigator.geolocation.getCurrentPosition(position => {
      resolve(position.coords);
    });
  })
);
```

- `page.evaluate()` runs JavaScript in the browser page.
- `navigator.geolocation` is the browser geolocation API.
- `getCurrentPosition()` requests the current position.
- `position.coords` contains coordinate data.
- The Promise allows the test to await the asynchronous callback.

### 12.5 Print the coordinates

```typescript
console.log("Latitude:", location.latitude);
console.log("Longitude:", location.longitude);
```

This prints the coordinates returned by the browser.

### 12.6 Assert the coordinates

```typescript
expect(location.latitude).toBe(1.4613183);
expect(location.longitude).toBe(-26.2559297);
```

These exact-value assertions verify that the browser returns the configured coordinates.

### 12.7 Important correction to the test title

The supplied test is named `Geo location simulation for New York`, but the configured coordinates are:

- Latitude: `1.4613183`
- Longitude: `-26.2559297`

Those values are not New York City coordinates. The test title should be changed to a neutral name such as `Geolocation simulation`, or the coordinates should be changed to the intended test location. The code itself only proves that the browser returns the configured values; it does not prove that the application displays or behaves as if the user is in New York.

### 12.8 Improve the geolocation Promise

The supplied Promise handles only the success callback. A more robust version should also handle the error callback:

```typescript
const location = await page.evaluate(() =>
  new Promise<GeolocationCoordinates>((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(
      position => resolve(position.coords),
      error => reject(new Error(error.message))
    );
  })
);
```

This ensures a permission or location error is surfaced instead of leaving the test waiting indefinitely.

---

## 13. Geolocation versus Persistent Context

| Feature | Geolocation | Persistent Context |
|---|---|---|
| Main purpose | Simulate geographic coordinates | Retain browser profile data |
| Main API | `geolocation` context option | `chromium.launchPersistentContext()` |
| Typical use | Location-based application testing | Reusing cookies/profile state |
| Permission | Usually grant `geolocation` | Depends on the feature being tested |
| Stored data | Configured context setting | Browser profile data in a user-data directory |
| Example validation | Read latitude and longitude | Verify authenticated page/session |

These features solve different testing problems. They can be used in separate tests or combined where the application requires both.

---

## 14. Running the Project and the Two Programs

### Cucumber commands

```bash
npm install
npm run test:login
npm run test:cucumber
npm run test:dry
```

### Playwright Test commands

The two supplied programs should be saved as separate `.spec.ts` files inside the configured `tests` directory, for example:

```text
tests/
├── PersistentContext.spec.ts
└── Geolocation.spec.ts
```

Run all Playwright Test tests:

```bash
npx playwright test
```

Run an individual test file:

```bash
npx playwright test tests/PersistentContext.spec.ts
npx playwright test tests/Geolocation.spec.ts
```

Run with a visible browser:

```bash
npx playwright test --headed
```

The supplied persistent-context program already sets `headless: false` for its persistent browser launch. The geolocation test uses the Playwright Test configuration, which also sets `headless: false` in the uploaded project.

**Do not place these Playwright Test programs inside Cucumber step-definition files and expect `cucumber-js` to execute them.** They use the Playwright Test runner's `test`, `expect`, and `test.use()` APIs.

---

## 15. CI/CD Workflow in the Uploaded Project

The uploaded `.github/workflows/playwright.yml` defines a GitHub Actions workflow that:
1. Runs on pushes and pull requests targeting `main` or `master`.
2. Checks out the repository.
3. Sets up Node.js using the LTS version.
4. Installs dependencies using `npm ci`.
5. Installs Playwright browsers and system dependencies.
6. Runs `npx playwright test`.
7. Uploads the Playwright report directory as an artifact when the workflow is not cancelled.

**Important observation:** The workflow runs the Playwright Test runner. It does not currently run the Cucumber npm scripts. If Cucumber execution is required in CI, add a separate step such as `npm run test:cucumber`.

Persistent browser profiles should generally not be reused as shared authenticated profiles in CI. The `user-data` directory is machine-local state and can create security, isolation, and parallel-execution problems.

---

## 16. Framework Review – Observations from the Uploaded Source

These are observations about the supplied project, not assumptions about code that was not present in the archive.

1. **Cucumber and Playwright Test coexist:** There are Cucumber feature/step files and standalone Playwright Test specs.
2. **POM is only used by the standalone login spec:** Cucumber steps currently use locators directly.
3. **Assertions are missing in Cucumber login steps:** The `Then` steps print messages rather than verifying the application.
4. **Browser cleanup is missing in the shown Cucumber steps:** The browser is launched in the Background step but no `After` hook is shown.
5. **Support directory is referenced:** `cucumber.js` requires `src/support/**/*.ts`, but no support file was included in the inspected project.
6. **Login method uses fixed credentials:** `LoginPage.login()` hardcodes one username and password.
7. **CI currently runs Playwright Test only:** The GitHub Actions workflow does not invoke Cucumber.
8. **Geolocation test title and coordinates do not match:** The title says New York, while the coordinates are not New York City.
9. **Geolocation page relevance:** The supplied test reads browser coordinates after opening Leaftaps, but it does not verify a location-dependent feature in the Leaftaps UI.
10. **Persistent context is a standalone Playwright Test example:** It is not integrated into the uploaded Cucumber lifecycle.

---

## 17. Best Practices

- Keep feature files focused on business behaviour.
- Keep step definitions short and delegate page interactions to page objects.
- Use parameterized steps for reusable test data.
- Use real assertions in `Then` steps; console output alone is not a test assertion.
- Use Cucumber hooks for setup and teardown where appropriate.
- Avoid sharing mutable browser/page variables across parallel scenarios.
- Keep credentials and secrets outside source code.
- Do not commit browser profile directories such as `user-data`.
- Use a unique user-data directory per persistent-context test run when parallel execution is possible.
- Validate the authenticated state using a reliable application-specific element or URL.
- Handle both success and error callbacks for browser APIs.
- Keep test names aligned with the actual data and behaviour being tested.
- Run Cucumber and Playwright Test with their respective runners.
- Ensure CI executes every test suite that the team expects to run.

---

## 18. Quick Revision

- **Cucumber:** BDD framework for writing and running Gherkin scenarios.
- **Gherkin:** Readable syntax used in feature files.
- **Scenario Outline:** Executes one scenario with multiple Examples rows.
- **Step definition:** Code implementation for a Gherkin step.
- **POM:** Design pattern that groups page locators and actions.
- **Browser:** Browser process launched by Playwright.
- **Browser context:** Isolated browser session.
- **Page:** A browser tab.
- **Persistent context:** Browser context backed by a persistent user-data directory.
- **Geolocation:** Browser API that provides geographic coordinates after permission is granted.
- **`page.evaluate()`:** Executes JavaScript in the page.
- **`expect()`:** Checks whether actual behaviour matches expected behaviour.
- **Cucumber hooks:** Lifecycle functions such as `Before` and `After`.
- **Playwright Test runner:** Executes files using Playwright's `test()` API.
