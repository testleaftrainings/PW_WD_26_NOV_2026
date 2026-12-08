# Playwright POM Project – Interview Questions and Answers

## 1. Project-based overview

These questions are based on the uploaded `pw_nov_wd_pom` project.

The project uses Playwright Test with TypeScript. It contains:

- `tests/pages/LoginPage.ts` – page class, locators, and login action
- `tests/testcases/LoginTestcase.spec.ts` – test that uses the page class
- `playwright.config.ts` – test configuration
- `package.json` – dependencies
- `.github/workflows/playwright.yml` – GitHub Actions workflow

The login page object receives the Playwright `page` fixture through its constructor, initializes three locators, and provides a `login()` method.

---

## 2. Basic POM interview questions

### Q1. What is Page Object Model?

**Answer:** Page Object Model is a test automation design pattern in which each application page is represented by a class. The class contains the locators and methods required to interact with that page. It improves reusability, maintainability, and separation of test logic from page interaction logic.

### Q2. Why have you implemented POM in this project?

**Answer:** I have created a separate `LoginPage` class to keep the login page locators and login actions in one place. The test file only needs to navigate to the application, create the page object, and call the login method. This avoids repeating the same login locators and actions in multiple tests.

### Q3. Which file contains the page object?

**Answer:** `tests/pages/LoginPage.ts`.

### Q4. Which file contains the login test?

**Answer:** `tests/testcases/LoginTestcase.spec.ts`.

### Q5. What is the responsibility of `LoginPage.ts`?

**Answer:** It stores the Playwright page reference, initializes the username, password, and Login button locators, and provides the `login()` method to perform the login actions.

### Q6. What is the responsibility of the test file?

**Answer:** The test file defines the test case, navigates to the application, creates the `LoginPage` object, and calls the login method.

### Q7. What are the advantages of POM?

**Answer:**

- Reuses page methods across test cases.
- Reduces duplicate locators and actions.
- Makes maintenance easier.
- Separates test flow from page implementation.
- Makes the framework easier to organize as it grows.

---

## 3. Constructor and object questions

### Q8. Why is a constructor used in `LoginPage`?

**Answer:** The constructor receives the Playwright `page` object from the test, stores it in the page class, and initializes the locators. It runs automatically when the test creates a `LoginPage` object.

### Q9. Explain this line:

```typescript
const loginObj = new LoginPage(page);
```

**Answer:** It creates an object of the `LoginPage` class and passes the current Playwright page fixture to the constructor. The constructor then stores the page and initializes the locators.

### Q10. What does `page: Page` mean?

**Answer:** `page` is the constructor parameter and `Page` is its TypeScript type. It means the constructor expects a Playwright Page object.

### Q11. What is the purpose of `this.page = page`?

**Answer:** `this.page` refers to the `page` property of the current `LoginPage` object. The right-hand `page` is the constructor parameter. The assignment stores the received page object so other methods in the class can use it.

### Q12. What is `this` in TypeScript?

**Answer:** `this` refers to the current class instance. In this project, `this.page` and `this.usernameField` refer to properties belonging to the current `LoginPage` object.

### Q13. Does the constructor execute when the class is declared?

**Answer:** No. It executes when an object is created using `new`, for example `new LoginPage(page)`.

### Q14. Can we create a `LoginPage` object without passing `page`?

**Answer:** Not with the current constructor signature. The constructor requires a `Page` argument. TypeScript will report a type error if the required argument is omitted.

---

## 4. Locator and Playwright questions

### Q15. Which locator strategy is used in this project?

**Answer:** The project uses Playwright's `getByRole()` locator.

### Q16. Explain this locator:

```typescript
this.usernameField = this.page.getByRole("textbox", { name: "Username" });
```

**Answer:** It identifies an element with the role `textbox` and accessible name `Username`. The locator is stored in the `usernameField` property for reuse.

### Q17. Why is `Locator` imported from Playwright?

**Answer:** `Locator` is the TypeScript type used for the locator properties. It tells TypeScript that these properties hold Playwright Locator objects.

### Q18. What is the difference between `Page` and `Locator`?

**Answer:**

| `Page` | `Locator` |
|---|---|
| Represents a browser tab/page | Represents a way to find an element |
| Used for navigation, page-level operations, and creating locators | Used to interact with elements |
| Example: `page.goto()` | Example: `usernameField.fill()` |

### Q19. What does `fill()` do?

**Answer:** It enters the specified value into an input element. In this project it enters the username and password.

### Q20. What does `click()` do?

**Answer:** It clicks the element represented by the locator. In this project it clicks the Login button.

### Q21. Why do we use `await` with `fill()` and `click()`?

**Answer:** These Playwright actions are asynchronous. `await` waits for the action to complete before the next statement executes.

### Q22. What is the difference between `getByRole()` and `locator()`?

**Answer:** `getByRole()` locates elements by their accessibility role and accessible name. `locator()` is a more general locator API that can use CSS selectors, XPath, and other supported locator expressions.

---

## 5. Async and test fixture questions

### Q23. Why is the `login()` method declared as `async`?

**Answer:** It performs asynchronous Playwright actions and uses `await` for filling fields and clicking the button.

### Q24. What is a Playwright fixture?

**Answer:** A fixture provides a test with the resources it needs. The `{ page }` fixture used in this project provides a browser page for the test.

### Q25. Do we need to launch the browser manually in this test?

**Answer:** No. The Playwright Test runner provides the `page` fixture, so the test can use it directly.

### Q26. Explain this test declaration:

```typescript
test("Test to have login page methods", async ({ page }) => {
```

**Answer:** It declares a Playwright test with a title. The asynchronous callback receives the built-in `page` fixture through its parameter.

### Q27. What does `page.goto()` do?

**Answer:** It navigates the browser page to the given URL.

---

## 6. Code understanding questions

### Q28. What happens when this statement executes?

```typescript
const loginObj = new LoginPage(page);
```

**Answer:**

1. A `LoginPage` object is created.
2. The current `page` fixture is passed to the constructor.
3. `this.page` stores the page reference.
4. The username, password, and Login button locators are initialized.

### Q29. What happens when this statement executes?

```typescript
await loginObj.login();
```

**Answer:** The `login()` method runs. It fills the username, fills the password, and clicks the Login button in sequence.

### Q30. If the username locator changes, where should we update it?

**Answer:** Update it in `LoginPage.ts`. Tests that use this page object can continue calling the same `login()` method, provided the method's behavior and interface remain unchanged.

### Q31. Can multiple test cases use the same `LoginPage` class?

**Answer:** Yes. Each test can create a `LoginPage` object using its own `page` fixture and reuse the page methods.

### Q32. Why is the page object created inside the test?

**Answer:** The test receives its own `page` fixture. Passing that page into the page object connects the page class to the browser page used by that test.

---

## 7. Playwright configuration questions

### Q33. What is the purpose of `playwright.config.ts`?

**Answer:** It centralizes test settings such as the test directory, browser projects, reporter, retries, workers, and shared browser options.

### Q34. What does `testDir: "./tests"` mean?

**Answer:** Playwright searches for test files under the `tests` directory.

### Q35. What does `fullyParallel: true` mean?

**Answer:** It enables parallel test execution where the test structure and worker configuration allow it. Tests should be independent and should not rely on shared mutable state.

### Q36. What is the purpose of `forbidOnly`?

**Answer:** It prevents tests marked with `.only` from being run in CI when the CI environment variable is set. This helps avoid accidentally running only a subset of tests.

### Q37. Explain the retry configuration.

```typescript
retries: process.env.CI ? 2 : 0,
```

**Answer:** If the `CI` environment variable is set, Playwright retries a failed test up to two times. Otherwise, it does not retry.

### Q38. What does `workers: process.env.CI ? 1 : undefined` mean?

**Answer:** In CI, the configuration uses one worker. Outside CI, `undefined` allows Playwright to use its default worker setting.

### Q39. What is the purpose of `reporter: "html"`?

**Answer:** It configures Playwright to generate an HTML test report.

### Q40. What does `trace: "on-first-retry"` do?

**Answer:** It captures a trace when a test is retried for the first time. The trace can help investigate test failures.

### Q41. What does `headless: false` mean?

**Answer:** The browser runs with its user interface visible instead of running in headless mode.

### Q42. Which browser project is active in the uploaded configuration?

**Answer:** Chromium, configured with the Desktop Chrome device settings. The Firefox, WebKit, mobile, and branded browser examples are commented out.

---

## 8. Package and CI questions

### Q43. What is the purpose of `package.json`?

**Answer:** It contains project metadata and dependency declarations. In this project it declares `@playwright/test` and `@types/node` as development dependencies.

### Q44. What is `@playwright/test`?

**Answer:** It is the Playwright Test package. It provides the test runner, fixtures, assertions, and Playwright testing APIs.

### Q45. What is the purpose of `@types/node`?

**Answer:** It provides TypeScript type definitions for Node.js APIs.

### Q46. What is the purpose of the GitHub Actions workflow?

**Answer:** It automates the execution of the Playwright test suite when code is pushed or a pull request is created for the configured branches.

### Q47. What are the main steps in the uploaded workflow?

**Answer:**

1. Check out the repository.
2. Set up Node.js.
3. Install dependencies using `npm ci`.
4. Install Playwright browsers and system dependencies.
5. Run `npx playwright test`.
6. Upload the Playwright HTML report as an artifact.

### Q48. Why does the workflow use `npm ci`?

**Answer:** `npm ci` installs dependencies from the lock file and is suitable for repeatable CI installations.

### Q49. How do you run the complete test suite?

**Answer:**

```bash
npx playwright test
```

### Q50. How do you run only the POM login test?

**Answer:**

```bash
npx playwright test tests/testcases/LoginTestcase.spec.ts
```

---

## 9. Scenario-based interview questions

### Q51. There are 20 test cases that need to log in. How would you avoid writing the same login steps in every test?

**Answer:** Create a reusable `LoginPage` class with the username and password locators and a `login()` method. Each test can create the page object and call the method.

### Q52. The Username textbox accessible name changes. What would you do?

**Answer:** Update the username locator in `LoginPage.ts` and run the tests that use it. Centralizing the locator in the page class reduces the number of files that need changes.

### Q53. A test clicks Login but still passes even when the login is unsuccessful. What is missing?

**Answer:** The test needs an assertion. It currently performs actions but does not verify the expected result. Add an assertion for a reliable post-login URL, heading, or element based on the application's behavior.

### Q54. The test works locally but fails in GitHub Actions. What would you investigate?

**Answer:**

- Review the GitHub Actions job logs.
- Confirm dependencies install successfully.
- Confirm the required Playwright browser and system dependencies are installed.
- Check environment variables and test data.
- Review the trace and HTML report if they were generated.
- Check whether the application is reachable from the CI runner.

### Q55. A locator is duplicated in several test files. How would you improve the design?

**Answer:** Move the locator and related page action into the relevant page class and reuse the page class from the test files.

### Q56. Two tests run in parallel and update the same test account. What could happen?

**Answer:** They may interfere with each other and produce inconsistent results. Use independent test data or accounts, or control parallel execution for the affected tests.

### Q57. The password is committed directly in the page class. Is that a good practice?

**Answer:** No. Credentials should not be committed to source control. Use environment variables or an approved secret-management solution and ensure secrets are not printed in logs.

### Q58. Why might `tests/example.spec.ts` run when you execute the entire suite?

**Answer:** Because the configuration sets `testDir` to `./tests`, and the example spec file is inside that directory. Playwright discovers matching test files under the configured test directory.

---

## 10. Practical coding and follow-up questions

### Q59. Add a method to the page class to clear the username field.

**Expected approach:**

```typescript
async clearUsername() {
  await this.usernameField.clear();
}
```

### Q60. How would you add an assertion to the login test?

**Expected approach:** Import `expect` from `@playwright/test` and assert a known post-login condition. The exact assertion must match the application's real behavior.

```typescript
import { test, expect } from "@playwright/test";

test("Login test", async ({ page }) => {
  await page.goto("https://leaftaps.com/opentaps/control/main");

  const loginObj = new LoginPage(page);
  await loginObj.login();

  // Replace this with a verified expected URL or page element.
  await expect(page).toHaveURL(/expected-path/);
});
```

The `expected-path` value is a placeholder, not a verified URL for this application.

### Q61. How would you rename `passwordFiled` correctly?

**Answer:** Rename the property to `passwordField` in its declaration, constructor assignment, and every place where it is used.

### Q62. How would you create a second test using the same page class?

**Answer:** Declare another Playwright `test()` block, receive its own `{ page }` fixture, navigate to the required page, create `new LoginPage(page)`, and call the required page method.

### Q63. What is one improvement you would make to this project first?

**Suggested answer:** I would add a meaningful assertion after the login action. The current test clicks the Login button but does not verify whether the user reached the expected logged-in state.

---

## 11. Quick revision table

| Topic | Key point |
|---|---|
| POM | Represents a page using a class |
| `LoginPage` | Holds login locators and login action |
| Constructor | Receives the page and initializes locators |
| `this` | Refers to the current object |
| `Page` | Represents a browser page |
| `Locator` | Represents a way to identify an element |
| `getByRole()` | Finds elements using role and accessible name |
| `fill()` | Enters text into an input |
| `click()` | Clicks an element |
| `async` / `await` | Handles asynchronous Playwright actions |
| `new LoginPage(page)` | Creates the page object and invokes its constructor |
| `{ page }` | Receives the Playwright page fixture |
| `testDir` | Defines the test search directory |
| HTML reporter | Generates an HTML report |
| GitHub Actions | Runs tests in CI |

## 12. Candidate evaluation guide

Use this guide while interviewing someone who claims to understand this project.

| Skill area | What a good candidate should explain |
|---|---|
| POM fundamentals | Why locators and page actions are separated from test cases |
| Constructor | How the page fixture is passed into and stored by the page class |
| TypeScript | Meaning of `Page`, `Locator`, class properties, and `this` |
| Playwright locators | Why `getByRole()` is used and how accessible names work |
| Async programming | Why Playwright actions use `await` |
| Test runner | How the built-in `page` fixture is supplied |
| Assertions | Why actions alone are not enough to validate a test |
| Configuration | How browser projects, retries, workers, and reporters are configured |
| CI | How GitHub Actions installs dependencies and executes tests |
| Framework design | How the candidate would improve reuse, security, and maintainability |

### Performance indicators

- **Strong:** Explains the end-to-end execution flow, constructor behavior, fixtures, locators, and why assertions are required. Can suggest practical improvements.
- **Good:** Understands the page class and test interaction but needs some prompting on configuration or CI.
- **Needs improvement:** Can describe individual lines but cannot explain why POM is used or how the test and page class are connected.
- **Weak:** Cannot explain the constructor argument, `page` fixture, locator types, or asynchronous actions.
