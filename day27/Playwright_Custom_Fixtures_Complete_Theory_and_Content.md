# Playwright Custom Fixtures with TypeScript – Complete Theory and Code Reference

## 1. Learning objectives

After studying this document, you should be able to:

- Explain Playwright fixtures and why they are used.
- Differentiate built-in fixtures and custom fixtures.
- Understand `test as base` and `base.extend()`.
- Understand the purpose of the `MyFixtures` TypeScript type.
- Explain the setup, `use()`, and teardown phases of a fixture.
- Trace how login and application navigation are performed before a test.
- Use the custom `myHomePage` fixture inside a test.
- Explain why `expect` is exported from the custom fixture module.

## 2. What is a Playwright fixture?

A fixture is a reusable setup mechanism provided by Playwright Test. It prepares the resources or application state required by a test and makes them available to that test.

For example, a test may need:

- A browser page
- An authenticated user session
- A page object
- A database connection
- Test data

Playwright provides built-in fixtures such as `page`, `browser`, and `context`. We can also create our own fixtures when a project needs a repeatable setup process.

In this project, the custom fixture performs the common application preparation:

1. Opens the application.
2. Logs in using `LoginPage`.
3. Navigates through CRM/SFA using `WelcomePage`.
4. Creates a `MyHomePage` page object.
5. Provides that object to the test.

The test can then start directly with the functionality it needs to verify.

## 3. Built-in fixtures vs custom fixtures

| Built-in fixture | Custom fixture |
|---|---|
| Provided by Playwright Test | Created by the framework or project |
| Examples: `page`, `browser`, `context` | Example in this project: `myHomePage` |
| Provides standard Playwright resources | Provides project-specific setup or resources |
| Can be used directly in tests | Must be registered by extending the Playwright test object |

The custom fixture in this project depends on the built-in `page` fixture. Playwright creates and supplies `page`; the custom fixture uses it to open the application and prepare the page objects.

## 4. Project custom fixture code

The fixture code shared for this project is:

```typescript
import { test as base } from "@playwright/test";

import { LoginPage } from "./pages/LoginPage";
import { WelcomePage } from "./pages/WelcomePage";
import { MyHomePage } from "./pages/MyHomePage";

type MyFixtures = {
  myHomePage: MyHomePage;
};

export const test = base.extend<MyFixtures>({
  myHomePage: async ({ page }, use) => {
    // Open application
    await page.goto("/");

    // Login
    const loginPage = new LoginPage(page);
    await loginPage.login();

    // Click CRM/SFA
    const welcomePage = new WelcomePage(page);
    await welcomePage.clickCrmsfa();

    // Prepare MyHomePage object
    const homePage = new MyHomePage(page);

    // Provide the object to the test
    await use(homePage);
  },
});

export { expect } from "@playwright/test";
```

## 5. Line-by-line explanation

### 5.1 Import the Playwright test object as `base`

```typescript
import { test as base } from "@playwright/test";
```

- `test` is the Playwright Test function/object used to declare tests and extend fixtures.
- `as base` renames the imported identifier locally.
- In this file, the name `base` represents the original Playwright test object.
- The original test object is retained so that the project can extend it.

Why use `base`? The code creates a customized test object from the original Playwright test object. Naming the original object `base` makes the relationship clear.

### 5.2 Import the page classes

```typescript
import { LoginPage } from "./pages/LoginPage";
import { WelcomePage } from "./pages/WelcomePage";
import { MyHomePage } from "./pages/MyHomePage";
```

These imports bring the project's page classes into the fixture file.

| Class | Responsibility in this fixture |
|---|---|
| `LoginPage` | Performs the login operation |
| `WelcomePage` | Performs the CRM/SFA navigation |
| `MyHomePage` | Represents the application home page object supplied to the test |

The fixture coordinates these page objects to complete the common setup.

### 5.3 Define the custom fixture type

```typescript
type MyFixtures = {
  myHomePage: MyHomePage;
};
```

- `type` creates a TypeScript type alias.
- `MyFixtures` describes the custom fixtures that this project adds.
- `myHomePage` is the name that tests will use when requesting this fixture.
- `MyHomePage` is the TypeScript type of the value the fixture provides.

This type tells TypeScript that the extended test object includes a fixture named `myHomePage`, and that its value is a `MyHomePage` object.

The name on the left (`myHomePage`) is the fixture name. The type on the right (`MyHomePage`) describes the value supplied by the fixture.

### 5.4 Extend the original Playwright test object

```typescript
export const test = base.extend<MyFixtures>({
```

Break this statement down:

- `base` is the original Playwright test object imported earlier.
- `extend()` adds custom fixtures to the test object.
- `<MyFixtures>` is a TypeScript generic type argument. It tells TypeScript which custom fixture names and value types are being added.
- The object passed to `extend()` contains the implementation of the custom fixture.
- `export const test` exports the extended test object so test files can import it.

Important: `base.extend()` does not remove the built-in fixtures. The extended test object still has built-in fixtures such as `page`, and it additionally provides `myHomePage`.

### 5.5 Declare the `myHomePage` fixture

```typescript
myHomePage: async ({ page }, use) => {
```

This defines the fixture named `myHomePage`.

- `myHomePage` must match the property declared in `MyFixtures`.
- `async` is used because the setup performs asynchronous Playwright actions.
- `{ page }` requests the built-in Playwright `page` fixture.
- `use` is the fixture callback through which the prepared value is provided to the test.

The fixture has two important phases:

1. Code before `await use(...)` is the setup phase.
2. Code after `await use(...)` is the teardown phase.

In this implementation, the fixture has setup code and calls `use(homePage)`. There is no additional cleanup code after `use()`.

### 5.6 Open the application

```typescript
await page.goto("/");
```

- `page` is the built-in Playwright page fixture.
- `goto()` navigates to the supplied URL.
- `"/"` is a relative path.
- The project's Playwright configuration must define an appropriate `baseURL` for this relative navigation to resolve correctly.

This is the first application setup action in the fixture.

### 5.7 Create the LoginPage object

```typescript
const loginPage = new LoginPage(page);
```

- `new` creates an object from the `LoginPage` class.
- The current Playwright `page` is passed to the constructor.
- The `LoginPage` constructor can store the page and initialize its locators.

The fixture now has a `loginPage` object connected to the same browser page.

### 5.8 Perform login

```typescript
await loginPage.login();
```

This calls the `login()` method defined in `LoginPage`.

The exact internal steps depend on the implementation of `LoginPage.login()`. In this fixture, the method is responsible for completing the login operation.

The `await` ensures the login method completes before the next setup action begins.

### 5.9 Create the WelcomePage object

```typescript
const welcomePage = new WelcomePage(page);
```

This creates an object of the `WelcomePage` class and passes the same Playwright page object to it.

The page object can use that page to locate and interact with the Welcome page elements.

### 5.10 Navigate to CRM/SFA

```typescript
await welcomePage.clickCrmsfa();
```

This invokes the `clickCrmsfa()` method from `WelcomePage`.

The fixture performs this navigation as part of the shared setup. Therefore, a test that requests `myHomePage` does not need to repeat the login and CRM/SFA navigation steps.

### 5.11 Create the MyHomePage object

```typescript
const homePage = new MyHomePage(page);
```

This creates the page object that the test will use.

The object is created after the fixture has opened the application, logged in, and navigated through CRM/SFA.

The constructor receives the same `page` object, so `MyHomePage` can interact with the current browser page.

### 5.12 Provide the object to the test

```typescript
await use(homePage);
```

This is the key line in a Playwright fixture.

- `homePage` is the value prepared by the fixture.
- `use()` passes that value to the test that requested `myHomePage`.
- The test can now access the object through its fixture parameter.
- The fixture remains active while the test uses the provided value.
- After the test finishes, execution resumes after the `await use(...)` line.

There is no explicit teardown operation after `use()` in the current code. If cleanup were required, it could be written after this line.

### 5.13 Export `expect`

```typescript
export { expect } from "@playwright/test";
```

This re-exports Playwright's `expect` assertion function from the fixture module.

The test file can import both `test` and `expect` from the same custom fixture module:

```typescript
import { test, expect } from "../fixtures/MyFixture";
```

This keeps the test's imports together. Exporting `expect` does not change its behavior; it is still Playwright Test's assertion API.

## 6. How a test consumes the custom fixture

Example usage shared for this project:

```typescript
import { test, expect } from "../fixtures/MyFixture";

test("Verify Leads functionality", async ({ myHomePage }) => {
  await myHomePage.clickLeads();
});
```

### Explanation

1. The test imports the extended `test` object from the custom fixture module.
2. It also imports `expect` from that module.
3. The test requests `myHomePage` through its callback parameter.
4. Playwright runs the fixture setup required for `myHomePage`.
5. The fixture opens the application, logs in, navigates to CRM/SFA, and creates the `MyHomePage` object.
6. The fixture passes the object to the test through `use(homePage)`.
7. The test calls `myHomePage.clickLeads()`.

The test does not have to repeat the common login and navigation sequence.

`expect` is imported in this example, but it is not used in the shown test body. It would be used when adding assertions.

## 7. Fixture execution lifecycle

The important lifecycle sequence is:

```text
Test requests { myHomePage }
          |
          v
Playwright identifies myHomePage fixture
          |
          v
Fixture requests built-in { page }
          |
          v
Playwright provides the page fixture
          |
          v
Setup starts
          |
          v
page.goto("/")
          |
          v
Create LoginPage(page)
          |
          v
loginPage.login()
          |
          v
Create WelcomePage(page)
          |
          v
welcomePage.clickCrmsfa()
          |
          v
Create MyHomePage(page)
          |
          v
await use(homePage)
          |
          v
Test receives myHomePage
          |
          v
Test executes myHomePage.clickLeads()
          |
          v
Test finishes
          |
          v
Fixture resumes after use()
          |
          v
Teardown section (if cleanup code exists)
```

In the current implementation, there is no cleanup statement after `await use(homePage)`. The fixture completes after the test has finished using the supplied object.

## 8. Why use a custom fixture in this project?

Without the custom fixture, every test that needs the CRM/SFA home page might have to repeat:

1. Navigate to the application.
2. Create the login page object.
3. Log in.
4. Create the welcome page object.
5. Click CRM/SFA.
6. Create the home page object.

With the custom fixture, the test requests `myHomePage` and starts from the prepared application state.

### Benefits

- Avoids repeating common setup in multiple tests.
- Keeps test cases focused on the feature being tested.
- Centralizes login and application navigation.
- Reuses the existing page object classes.
- Provides a typed page object to the test.
- Makes changes to common setup easier to maintain.

## 9. Important concepts to understand

### `base` vs `test`

| Name | Meaning |
|---|---|
| `base` | Original Playwright test object imported as an alias |
| `test` | Extended test object exported by the fixture file |

The exported `test` includes the built-in fixtures and the new `myHomePage` fixture.

### Fixture name vs page class name

| Name | Meaning |
|---|---|
| `myHomePage` | Fixture name requested by the test |
| `MyHomePage` | Type/class of the object supplied by the fixture |
| `homePage` | Local variable holding the created object inside the fixture |

### `page` vs `myHomePage`

| `page` | `myHomePage` |
|---|---|
| Built-in Playwright fixture | Custom project fixture |
| Provides the browser page | Provides a `MyHomePage` page object |
| Used to navigate and create page objects | Used by the test to call home-page actions |

### `use()` vs `await`

- `use()` is the fixture callback that provides the fixture value to the test.
- `await` waits for the fixture lifecycle to continue until the test has finished using the provided value.

### Setup and teardown

- Before `await use(value)`: fixture setup.
- At `await use(value)`: value is provided to the test.
- After `await use(value)`: fixture teardown.

The current code has no explicit cleanup after `use()`.

## 10. Common mistakes

1. **Importing the original `test` in a test file instead of the extended `test`:** the test will not have access to the custom `myHomePage` fixture unless it imports the extended object.
2. **Mismatch in fixture names:** `myHomePage` in `MyFixtures`, the `extend()` implementation, and the test parameter must match.
3. **Incorrect fixture type:** `myHomePage` is typed as `MyHomePage`, so the fixture should provide a compatible `MyHomePage` object.
4. **Forgetting `await`:** asynchronous navigation and page actions should be awaited.
5. **Calling `use()` before setup is complete:** the test could receive the page object before the required application setup has finished.
6. **Assuming teardown exists automatically in the code after `use()`:** teardown code must be written after `await use(...)` when cleanup is required.
7. **Using a relative URL without `baseURL`:** `page.goto("/")` depends on a configured base URL.
8. **Assuming `expect` is a custom assertion:** it is re-exported from Playwright Test; it is not newly implemented here.

## 11. Practical execution checklist

- Confirm the fixture file is saved in the expected location, for example `tests/fixtures/MyFixture.ts`.
- Confirm the three page class import paths are correct relative to the fixture file.
- Confirm the Playwright configuration has the correct `baseURL` for `page.goto("/")`.
- Confirm the login and CRM/SFA methods work independently.
- Import `test` from the custom fixture file in tests that need `myHomePage`.
- Run the relevant test file with the Playwright CLI.
- Add assertions to verify the expected application behavior; setup actions alone do not prove that a test passed its business requirement.

Example command (adjust the path to match the repository):

```bash
npx playwright test tests/testcases/LeadsTestcase.spec.ts
```

## 12. Practice activities

1. Explain why the original Playwright `test` is imported as `base`.
2. Explain what `base.extend<MyFixtures>()` does.
3. Identify the built-in fixture used by the custom fixture.
4. Explain the difference between `myHomePage` and `MyHomePage`.
5. Describe the actions that happen before `await use(homePage)`.
6. Explain what the test receives after `await use(homePage)`.
7. Add a cleanup statement after `await use(homePage)` and explain when it executes.
8. Create another test that requests `myHomePage` and calls a different method from `MyHomePage`.
9. Explain why a test should import `test` from the custom fixture module.
10. Explain why `page.goto("/")` depends on the configured `baseURL`.

## 13. Trainer summary

This custom fixture extends Playwright's built-in test object without removing its built-in fixtures. It introduces a typed fixture named `myHomePage`. When a test requests that fixture, Playwright supplies the built-in `page` fixture to the setup function. The fixture opens the application, performs login through `LoginPage`, navigates to CRM/SFA through `WelcomePage`, creates a `MyHomePage` object, and supplies it to the test using `await use(homePage)`.

The key teaching point is that a custom fixture can centralize repeatable application setup and provide a ready-to-use page object to test cases. This allows test files to focus on the feature behavior rather than repeating login and navigation steps.
