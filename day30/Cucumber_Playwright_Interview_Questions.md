# Cucumber + Playwright – Interview Questions and Answers

## Part 1: Framework and Architecture

### 1. Explain your automation framework.

**Answer:**

The uploaded project is a hybrid automation setup using Playwright for browser automation, Cucumber for BDD, TypeScript as the programming language, and Page Object Model as the design pattern.

The feature file contains business-readable Gherkin scenarios. Cucumber maps those steps to TypeScript step definitions. The step definitions use Playwright to interact with the application.

The repository also contains standalone Playwright Test-runner tests. Those are executed separately from Cucumber.

### 2. Which tools and technologies are used in this project?

**Answer:**
- Playwright – browser automation.
- Cucumber – BDD and Gherkin execution.
- TypeScript – programming language.
- Page Object Model – design pattern.
- Node.js and npm – runtime and dependency management.
- GitHub Actions – CI workflow for the Playwright Test suite.

### 3. What is a hybrid framework?

**Answer:**

A hybrid framework combines useful practices or components from multiple approaches. In this project, the combination described in the agenda is POM as the design pattern, Cucumber for BDD, TypeScript as the programming language, and Playwright as the web automation tool.

### 4. What is BDD?

**Answer:**

BDD stands for Behaviour-Driven Development. It describes application behaviour in a format that can be understood by business stakeholders, testers, and developers. Cucumber supports BDD through Gherkin feature files.

### 5. What is the difference between Cucumber and Playwright?

**Answer:**

Cucumber is used to define and execute business-readable scenarios. Playwright is used to automate browsers and interact with web applications. In this project, Cucumber calls Playwright APIs from step definitions.

### 6. What is Gherkin?

**Answer:**

Gherkin is the language used to write Cucumber feature files. It uses keywords such as Feature, Background, Scenario, Scenario Outline, Given, When, Then, And, and Examples.

### 7. What is the role of a feature file?

**Answer:**

A feature file describes the functionality and test scenarios in a readable format. The uploaded `login.feature` describes valid and invalid login behaviour for Leaftaps.

### 8. What is a step definition?

**Answer:**

A step definition is the TypeScript or JavaScript function connected to a Gherkin step. It contains the automation logic that performs the action or validation.

### 9. What is the purpose of cucumber.js?

**Answer:**

It configures how Cucumber loads and runs the project. In the uploaded project, it registers ts-node, loads TypeScript step and support files, selects the progress formatter, and suppresses the publish notice.

### 10. Why is ts-node/register used?

**Answer:**

The step definitions are written in TypeScript. `ts-node/register` allows Cucumber to load TypeScript files at runtime without requiring a separate manual compilation step first.

### 11. What is the purpose of package.json?

**Answer:**

It stores project metadata, dependencies, and npm scripts. The uploaded project defines `test:cucumber`, `test:login`, and `test:dry` scripts.

### 12. How do you execute the Cucumber login feature?

**Answer:**

```bash
npm run test:login
```

The script runs `cucumber-js src/features/login.feature`.

### 13. How do you execute all configured feature files?

**Answer:**

```bash
npm run test:cucumber
```

The script runs Cucumber against the feature-file glob configured in `package.json`.

### 14. What is a dry run in Cucumber?

**Answer:**

A dry run checks whether Gherkin steps can be matched to step definitions without executing the step-definition implementation.

```bash
npm run test:dry
```

It is useful for identifying undefined or unmatched steps, but it does not validate application behaviour.

---

## Part 2: Gherkin and Parameterization

### 15. What is the difference between Scenario and Scenario Outline?

**Answer:**

A Scenario represents one test case with its own steps and data. A Scenario Outline is a template that runs multiple times using data from an Examples table.

### 16. Why did you use Scenario Outline in the login feature?

**Answer:**

The valid login flow is the same for multiple username/password combinations. Scenario Outline allows the same steps to run with each row in the Examples table, avoiding duplicated scenarios.

### 17. How many times will the valid login Scenario Outline execute in the supplied feature?

**Answer:**

It has three Examples rows, so the Scenario Outline runs three times—once for each row.

### 18. What is the use of the Examples keyword?

**Answer:**

Examples supplies the data used by a Scenario Outline. Cucumber substitutes placeholders such as `<username>` and `<password>` with the values from each row.

### 19. How do you parameterize a step definition?

**Answer:**

Use a Cucumber expression such as `{string}` and accept the value as a function parameter.

```typescript
Given("The user Entered the username as {string}",
  async function (username: string) {
    await page.getByRole("textbox", { name: "Username" }).fill(username);
  }
);
```

The same implementation can handle different usernames.

### 20. Do we need separate step definitions for valid and invalid usernames?

**Answer:**

Not if the step wording is the same and the input is parameterized. The same `{string}` step can accept valid or invalid values. The expected outcome should be validated in the relevant Then step.

### 21. What is the difference between Given, When, and Then?

**Answer:**
- Given: precondition or initial state.
- When: action performed by the user.
- Then: expected outcome.

### 22. What is the difference between Given and And?

**Answer:**

Given establishes context. And continues a sequence of steps. `And` improves readability; it does not represent a different browser action or execution mechanism.

### 23. What is Background in Cucumber?

**Answer:**

Background contains common steps executed before each scenario in the feature. In the supplied feature, it launches the browser and opens the Leaftaps URL.

### 24. Does Background execute only once for the entire feature?

**Answer:**

No. It runs before each scenario. For a Scenario Outline, it runs before each generated example scenario as well.

---

## Part 3: Playwright and Locators

### 25. How do you launch Chromium in the Cucumber step definition?

**Answer:**

```typescript
browser = await chromium.launch({ headless: false });
```

This launches a visible Chromium browser.

### 26. What is the difference between Browser, BrowserContext, and Page?

**Answer:**
- Browser: the browser process.
- BrowserContext: an isolated browser session.
- Page: an individual tab within a context.

A common flow is:

```typescript
const browser = await chromium.launch();
const context = await browser.newContext();
const page = await context.newPage();
```

### 27. Why do you create a browser context?

**Answer:**

A context provides an isolated session for cookies, storage, and permissions. It helps separate one test's browser state from another test's state.

### 28. What is getByRole()?

**Answer:**

`getByRole()` locates an element using its accessible role and, optionally, accessible name.

Example from the project:

```typescript
page.getByRole("textbox", { name: "Username" });
page.getByRole("button", { name: "Login" });
```

### 29. What is the difference between locator() and getByRole()?

**Answer:**

`locator()` accepts CSS selectors, XPath selectors, and other supported selector forms. `getByRole()` locates elements using accessible roles and names, which often makes tests closer to how users perceive the page.

### 30. What does fill() do?

**Answer:**

`fill()` sets the value of an input or textarea. It is commonly used to enter text into fields.

### 31. What does page.goto() do?

**Answer:**

It navigates the page to the specified URL and waits according to the configured navigation waiting behaviour.

### 32. What is page.evaluate()?

**Answer:**

It executes JavaScript in the browser page context and returns the result to the test.

Example:

```typescript
const title = await page.evaluate(() => document.title);
```

### 33. Why should we use assertions?

**Answer:**

Assertions compare actual application behaviour with expected behaviour. Without assertions, a script may perform actions but fail to prove that the expected result occurred.

### 34. Is console.log() an assertion?

**Answer:**

No. It only prints information. A test assertion such as `expect(locator).toBeVisible()` checks an expected condition and can fail the test if it is not met.

---

## Part 4: Page Object Model

### 35. What is POM?

**Answer:**

Page Object Model is a design pattern that groups page locators and page actions into classes. It helps separate UI interaction logic from test scenarios.

### 36. How is POM implemented in the uploaded project?

**Answer:**

The `Login_Page.ts` file defines a `LoginPage` class. Its constructor receives a Playwright `Page` object and initializes username, password, and Login button locators. The `login()` method performs the login actions.

### 37. What is the purpose of the constructor in LoginPage?

**Answer:**

The constructor receives the current page and initializes the locators associated with the login page.

### 38. Why do we pass the Page object to the page class?

**Answer:**

The page object provides access to browser interactions. Passing it into the page class allows the class to create locators and perform actions on the correct browser tab.

### 39. Is the uploaded LoginPage method fully parameterized?

**Answer:**

No. The current `login()` method hardcodes `Demosalesmanager` and `crmsfa`. It could be made reusable by accepting username and password parameters.

Example:

```typescript
async login(username: string, password: string) {
  await this.username.fill(username);
  await this.password.fill(password);
  await this.loginButton.click();
}
```

### 40. Is the Cucumber step definition currently using the LoginPage class?

**Answer:**

No. The uploaded Cucumber step definitions interact with the page directly using `getByRole()`. The standalone Playwright test `tests/Login.spec.ts` uses the `LoginPage` class.

### 41. Why should step definitions use page objects?

**Answer:**

It keeps step definitions focused on scenario flow and moves UI-specific locators/actions into page classes. This improves reuse and maintainability.

---

## Part 5: Persistent Browser Context

### 42. What is a persistent browser context?

**Answer:**

A persistent browser context is a browser context created with a user-data directory. Browser profile information can be retained on disk and reused in later launches.

### 43. How do you create a persistent context in Playwright?

**Answer:**

```typescript
const context = await chromium.launchPersistentContext(
  "./user-data",
  { headless: false }
);
```

### 44. What is the purpose of the user-data directory?

**Answer:**

It stores browser profile data associated with the persistent context. Depending on the application and browser storage mechanism, this may include cookies, local storage, and profile preferences.

### 45. What is the difference between newContext() and launchPersistentContext()?

**Answer:**

`browser.newContext()` creates an isolated context that is not backed by a persistent user-data directory. `launchPersistentContext()` launches a browser with a persistent profile directory so profile data can be reused later.

### 46. Will the user remain logged in every time a persistent context is launched?

**Answer:**

Not necessarily. It depends on whether the application stores reusable authentication state in persistent browser storage and whether the server-side session or token is still valid. The application may expire or invalidate the session.

### 47. What is the use of context.pages()?

**Answer:**

It returns the pages currently open in the browser context.

### 48. Explain this line.

```typescript
const page = context.pages()[0] || await context.newPage();
```

**Answer:**

It reuses the first page if one already exists. If there is no existing page, it creates a new page.

### 49. How does the supplied persistent-context program decide whether login is required?

**Answer:**

It checks whether the username field is visible. If visible, it enters the credentials and clicks Login. Otherwise, it assumes the existing session is available.

### 50. Is checking only the username field a fully reliable session check?

**Answer:**

No. The field visibility check is a simple demonstration. A stronger approach should verify the authenticated URL or a known authenticated page element and handle unexpected loading or locator errors explicitly.

### 51. Why do we close the persistent context?

**Answer:**

To close the browser and release resources. Closing the context does not mean that its persistent user-data directory is automatically deleted.

### 52. Can two tests use the same persistent user-data directory simultaneously?

**Answer:**

They should not. Sharing one browser profile directory between simultaneous browser launches can cause profile locking, data corruption, and test interference. Use isolated directories for parallel runs.

### 53. What are practical use cases of persistent context?

**Answer:**
- Testing applications that retain login sessions.
- Reusing a controlled browser profile.
- Testing browser preferences.
- Testing workflows that depend on persistent cookies or local storage.

### 54. Does persistent context replace storageState?

**Answer:**

No. They are different approaches. Persistent context uses a browser profile directory. Playwright's `storageState` saves and reuses supported authentication state such as cookies and local storage through a state file. Choose the approach based on the test requirement.

---

## Part 6: Geolocation

### 55. What is geolocation in Playwright?

**Answer:**

Geolocation allows a test to simulate a browser's geographic coordinates. Playwright can configure latitude and longitude for the browser context.

### 56. How do you configure geolocation?

**Answer:**

```typescript
test.use({
  geolocation: {
    latitude: 1.4613183,
    longitude: -26.2559297
  },
  permissions: ["geolocation"]
});
```

### 57. Why do we need the geolocation permission?

**Answer:**

Websites generally need the user's permission to access browser geolocation. The Playwright permission setting grants the permission in the test context.

### 58. What is navigator.geolocation?

**Answer:**

It is a browser API that allows a website to request geographic position information, subject to permission and browser support.

### 59. What does getCurrentPosition() do?

**Answer:**

It requests the current geographic position. It provides the result through a success callback or an error callback.

### 60. Why is page.evaluate() used in the geolocation program?

**Answer:**

The test needs to access `navigator.geolocation`, which exists in the browser page context. `page.evaluate()` runs the JavaScript in that page context.

### 61. What does position.coords contain?

**Answer:**

It contains coordinate information such as latitude, longitude, and accuracy.

### 62. How do you validate the configured geolocation?

**Answer:**

Read the coordinates from `navigator.geolocation.getCurrentPosition()` and assert that the returned latitude and longitude match the configured values.

### 63. Does the supplied geolocation program prove that Leaftaps uses the location?

**Answer:**

No. It proves that the browser returns the configured coordinates. It does not verify that Leaftaps requests geolocation or displays a location-dependent result.

### 64. The test name says New York. Are the supplied coordinates New York coordinates?

**Answer:**

No. The supplied coordinates are latitude `1.4613183` and longitude `-26.2559297`. The title should be made neutral or the coordinates should be changed to the intended location.

### 65. What happens if the website does not request geolocation?

**Answer:**

The browser can still be configured with simulated coordinates, but the page will not read them unless it calls the geolocation API. The test can call the API directly using `page.evaluate()` to verify the browser configuration.

### 66. What is the difference between geolocation and permission?

**Answer:**

Geolocation is the location data configured for the browser context. Permission controls whether the page is allowed to access the browser's geolocation API.

### 67. Can geolocation be used to test delivery applications?

**Answer:**

Yes. A delivery application can be tested with different simulated coordinates to verify service availability, delivery zones, or location-specific information. The test should assert the actual application result, not only the browser coordinates.

---

## Part 7: Playwright Test Runner and Cucumber

### 68. Does the uploaded project use only Cucumber?

**Answer:**

No. It contains Cucumber feature and step-definition files as well as standalone Playwright Test specs in the `tests` directory.

### 69. How do you run Playwright Test tests?

**Answer:**

```bash
npx playwright test
```

### 70. How do you run only one Playwright spec file?

**Answer:**

```bash
npx playwright test tests/Login.spec.ts
```

### 71. Does playwright.config.ts configure Cucumber?

**Answer:**

No. It configures the Playwright Test runner. Cucumber is executed separately through `cucumber-js` and its configuration.

### 72. What is the difference between Playwright's test fixture and a manually created browser?

**Answer:**

The Playwright Test runner can provide fixtures such as `{ page }`, managing their setup and teardown. In the uploaded Cucumber steps, the browser and page are manually created and stored in variables.

### 73. Can we use test.use() inside a Cucumber step definition?

**Answer:**

`test.use()` is a Playwright Test runner configuration API. It is intended for Playwright Test files and should not be treated as a Cucumber step-level configuration API. For Cucumber, configure the browser context directly when creating it.

---

## Part 8: Hooks, Validation, and Framework Improvements

### 74. What are Cucumber hooks?

**Answer:**

Hooks are lifecycle functions that execute at defined points in a Cucumber scenario. Common hooks include `Before` and `After`.

### 75. Why are hooks useful?

**Answer:**

They centralize repeated setup and cleanup tasks, such as launching a browser before a scenario and closing it afterward.

### 76. Does the uploaded project currently show Cucumber hooks?

**Answer:**

No hook implementation was present in the inspected source files. The `cucumber.js` configuration does include `src/support/**/*.ts`, which is a configured location where support code and hooks could be added.

### 77. What is missing from the current valid-login Then step?

**Answer:**

It only prints a message. It should verify an actual success condition, such as an authenticated page heading, URL, or element.

### 78. What is missing from the invalid-login Then step?

**Answer:**

It only prints a message. It should locate and assert the actual error message displayed by the application.

### 79. Why is browser cleanup important?

**Answer:**

It releases browser resources and prevents leftover browser processes from affecting later scenarios or test runs.

### 80. How would you improve the uploaded Cucumber framework?

**Answer:**

I would:
1. Add Cucumber hooks for browser setup and cleanup.
2. Use a scenario-specific context or World object to manage browser and page state.
3. Integrate the LoginPage POM into the Cucumber steps.
4. Parameterize the page object's login method.
5. Add real assertions for successful and unsuccessful login.
6. Avoid sharing mutable browser/page state across parallel scenarios.
7. Add Cucumber execution to CI if the team expects Cucumber tests to run in the pipeline.

### 81. Why should we avoid global page variables in parallel execution?

**Answer:**

Parallel scenarios can overwrite or interfere with shared variables. Each scenario should have its own browser context and page, managed through scenario-scoped state.

### 82. What is the purpose of the GitHub Actions workflow?

**Answer:**

It automates the Playwright Test execution on pushes and pull requests targeting the configured branches. It checks out the repository, installs dependencies and browsers, runs tests, and uploads the Playwright report artifact.

### 83. Does the uploaded GitHub Actions workflow execute Cucumber?

**Answer:**

No. Its test command is `npx playwright test`. A separate Cucumber command would need to be added to the workflow to run the Cucumber suite.

---

## Part 9: Scenario-Based and Tricky Questions

### 84. The first persistent-context run logs in, but the second run asks for login again. Why?

**Answer:**

Possible reasons include:
- The application uses session-only storage.
- The server invalidated or expired the session.
- Authentication state is not stored in the persistent profile.
- The application requires reauthentication.
- The test's login-detection logic is not correctly identifying the current state.

Investigate the application's authentication mechanism and verify the stored browser state.

### 85. The persistent-context test says the user is already logged in, but the inventory page is not displayed. What could be wrong?

**Answer:**

The username locator may not have been visible for a reason other than successful authentication. The test should verify the current URL and a known authenticated-page element instead of relying only on the absence of the username field.

### 86. The geolocation test hangs. What could be the reason?

**Answer:**

The Promise in the supplied code handles only the success callback. If the browser reports a geolocation error, the Promise is not rejected or resolved. Add an error callback and reject the Promise when an error occurs.

### 87. The geolocation values are correct, but the application still shows the wrong city. Why?

**Answer:**

The test only validates the browser coordinates. The application may use IP-based location, a backend service, cached data, or its own location mapping. Verify which location source the application actually uses and assert the resulting UI behaviour.

### 88. The valid-login test passes even when login fails. What is the likely issue?

**Answer:**

The current Cucumber Then step only prints a message. It does not assert that the user reached an authenticated page. Add an assertion based on the actual success condition.

### 89. Why might a Cucumber step be reported as undefined?

**Answer:**

Possible reasons:
- The feature wording does not match the step expression.
- The step-definition file is not loaded.
- The configured path is incorrect.
- TypeScript registration is missing.
- The expression or parameter type does not match the step text.

### 90. What is the difference between a test action and a test validation?

**Answer:**

An action changes or interacts with the application, such as filling a field or clicking Login. A validation checks the outcome, such as verifying an error message or confirming that the Products heading is visible.

### 91. Can the persistent-context and geolocation examples run through `npm run test:login`?

**Answer:**

No. That command runs the Cucumber login feature. The two examples use Playwright Test APIs and should be saved as spec files and executed with `npx playwright test`.

### 92. Can the persistent-context and geolocation features be integrated into Cucumber?

**Answer:**

Yes, but their setup must be adapted to Cucumber's lifecycle. For example, create the browser context with the required persistent profile or geolocation options in the appropriate Cucumber setup code, then use the page in step definitions. Do not use Playwright Test-only APIs such as `test.use()` as if they were Cucumber hooks.

### 93. Why should a browser user-data directory not be committed to Git?

**Answer:**

It may contain cookies, authentication state, browsing data, or other sensitive profile information. It should be excluded from source control.

### 94. What is the difference between checking coordinates and validating a location-based business requirement?

**Answer:**

Checking coordinates verifies the browser API returns the configured values. Validating the business requirement checks what the application does with that location—for example, whether a delivery zone or location-specific result is correct.

---

## Part 10: Code-Based Questions

### 95. What is the output of this expression when the context has no pages?

```typescript
const page = context.pages()[0] || await context.newPage();
```

**Answer:**

`context.pages()[0]` is `undefined`, so the expression creates a new page and assigns it to `page`.

### 96. What is the purpose of this assertion?

```typescript
await expect(page).toHaveURL(/inventory/);
```

**Answer:**

It verifies that the page URL matches the regular expression `/inventory/`.

### 97. What is the purpose of this assertion?

```typescript
await expect(page.locator(".title")).toHaveText("Products");
```

**Answer:**

It verifies that the element matching `.title` has the expected text `Products`.

### 98. What is the purpose of `.catch(() => false)`?

**Answer:**

It catches a rejected Promise and returns `false`. In the supplied code, this means a rejected `isVisible()` call is treated as if the username field were not visible. This can hide errors, so use it carefully.

### 99. What does this code do?

```typescript
await page.evaluate(() =>
  navigator.geolocation.getCurrentPosition(position => {
    console.log(position.coords.latitude);
  })
);
```

**Answer:**

It runs JavaScript in the browser page and requests the current geolocation. The success callback prints the returned latitude in the browser context. To return the value to the test runner, wrap the callback in a Promise and resolve with the coordinates.

### 100. Why is `async` and `await` used throughout these programs?

**Answer:**

Browser operations such as launching a browser, navigating, filling fields, clicking, and reading geolocation are asynchronous. `await` ensures the test waits for each Promise to complete before moving to the next dependent operation.

---

## Final Interview Revision Checklist

Before an interview, be prepared to explain these points without reading:

- [ ] Explain the hybrid framework architecture.
- [ ] Explain the difference between Cucumber and Playwright.
- [ ] Explain Feature, Background, Scenario, Scenario Outline, and Examples.
- [ ] Explain parameterized `{string}` steps.
- [ ] Explain Browser, BrowserContext, and Page.
- [ ] Explain how the LoginPage POM is structured.
- [ ] Explain how persistent context stores browser profile state.
- [ ] Explain `launchPersistentContext()` and the user-data directory.
- [ ] Explain how the program decides whether login is required.
- [ ] Explain how to validate the authenticated page.
- [ ] Explain geolocation, latitude, longitude, and permissions.
- [ ] Explain `navigator.geolocation.getCurrentPosition()`.
- [ ] Explain `page.evaluate()` and Promise handling.
- [ ] Explain why the supplied coordinates do not represent New York City.
- [ ] Explain why console.log is not a test assertion.
- [ ] Explain Cucumber hooks and scenario-level browser cleanup.
- [ ] Explain how Cucumber and Playwright Test are executed separately.
- [ ] Explain what the GitHub Actions workflow currently runs.
