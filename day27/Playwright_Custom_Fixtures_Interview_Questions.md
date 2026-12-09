# Playwright Custom Fixtures – Interview Questions and Answers

## 1. Project context

The questions in this document are based on the custom fixture implementation discussed for the Playwright TypeScript project.

The fixture:

- Imports Playwright's `test` as `base`.
- Imports `LoginPage`, `WelcomePage`, and `MyHomePage`.
- Defines a `MyFixtures` type.
- Extends the original test object using `base.extend<MyFixtures>()`.
- Uses the built-in `page` fixture.
- Opens the application, logs in, and navigates to CRM/SFA.
- Creates a `MyHomePage` object and provides it to the test using `await use(homePage)`.
- Re-exports Playwright's `expect`.

The related test usage is:

```typescript
import { test, expect } from "../fixtures/MyFixture";

test("Verify Leads functionality", async ({ myHomePage }) => {
  await myHomePage.clickLeads();
});
```

---

## 2. Basic fixture interview questions

### Q1. What is a fixture in Playwright?

**Answer:** A fixture is a reusable setup mechanism that provides the resources or application state required by a test. Playwright has built-in fixtures, and we can create custom fixtures for project-specific setup.

### Q2. Why do we use fixtures?

**Answer:** Fixtures help manage common setup and cleanup logic. They reduce repeated code and allow tests to receive ready-to-use resources.

### Q3. What are built-in fixtures in Playwright?

**Answer:** Built-in fixtures are provided by Playwright Test. Examples include `page`, `browser`, and `context`.

### Q4. What is a custom fixture?

**Answer:** A custom fixture is a fixture created by the automation framework to provide project-specific setup or resources. In this project, `myHomePage` is a custom fixture.

### Q5. What is the custom fixture name in this project?

**Answer:** `myHomePage`.

### Q6. What does the `myHomePage` fixture provide?

**Answer:** It provides an initialized `MyHomePage` page object after opening the application, logging in, and navigating to CRM/SFA.

### Q7. What is the main advantage of this custom fixture?

**Answer:** It avoids repeating the common application setup in every test. Tests can request `myHomePage` and start with the required page object.

### Q8. What is the difference between a built-in fixture and a custom fixture?

**Answer:** A built-in fixture is supplied by Playwright Test, while a custom fixture is defined by the project. The custom fixture can use built-in fixtures to prepare project-specific resources.

---

## 3. `test as base` and `base.extend()` questions

### Q9. Explain this import:

```typescript
import { test as base } from "@playwright/test";
```

**Answer:** It imports Playwright's `test` object and gives it the local alias `base`. The original test object is used as the starting point for adding custom fixtures.

### Q10. Why is `test` renamed as `base`?

**Answer:** To distinguish the original Playwright test object from the extended test object that will be exported from the fixture file.

### Q11. What does `base.extend()` do?

**Answer:** It creates an extended Playwright test object by registering additional fixtures. It does not remove the built-in fixtures.

### Q12. Does `base.extend()` replace the built-in `page` fixture?

**Answer:** No. It extends the test object. The built-in fixtures remain available, and the project adds `myHomePage`.

### Q13. What is the purpose of `export const test`?

**Answer:** It exports the extended test object so test files can import it and request the custom fixture.

### Q14. What happens if a test imports `test` directly from `@playwright/test`?

**Answer:** That test uses the original Playwright test object and will not have the project's custom `myHomePage` fixture registered. Tests that need this fixture should import the extended `test` from the custom fixture module.

---

## 4. TypeScript type questions

### Q15. What is the purpose of `MyFixtures`?

**Answer:** It defines the TypeScript shape of the custom fixtures added to the Playwright test object.

### Q16. Explain this code:

```typescript
type MyFixtures = {
  myHomePage: MyHomePage;
};
```

**Answer:** It defines a type alias named `MyFixtures`. The type describes a fixture property named `myHomePage`, whose value is expected to be a `MyHomePage` object.

### Q17. What is the difference between `myHomePage` and `MyHomePage`?

**Answer:** `myHomePage` is the fixture property name requested by the test. `MyHomePage` is the TypeScript class/type of the object that the fixture provides.

### Q18. Why do we write `base.extend<MyFixtures>()`?

**Answer:** `MyFixtures` is passed as a generic type argument so TypeScript knows the names and types of the custom fixtures being added.

### Q19. What happens if the fixture name in the type and implementation does not match?

**Answer:** TypeScript can report a type mismatch, and the test may not be able to request the expected fixture correctly. The name should be consistent in the type declaration, fixture implementation, and test parameter.

---

## 5. Fixture callback and lifecycle questions

### Q20. Explain this fixture declaration:

```typescript
myHomePage: async ({ page }, use) => {
```

**Answer:** It defines an asynchronous fixture named `myHomePage`. It requests the built-in `page` fixture and receives the `use` callback, which provides the prepared fixture value to the test.

### Q21. Why is the fixture function asynchronous?

**Answer:** It performs asynchronous actions such as navigation, login, and page interactions. These actions need to be awaited.

### Q22. What is `page` in the fixture callback?

**Answer:** It is Playwright's built-in page fixture. Playwright provides it to the custom fixture.

### Q23. What is `use` in a Playwright fixture?

**Answer:** `use` is the fixture callback used to provide the prepared value to the test. The fixture pauses at `await use(value)` while the test uses that value.

### Q24. What is the setup phase of a fixture?

**Answer:** The setup phase is the code executed before `await use(value)`. In this project, it includes opening the application, logging in, navigating to CRM/SFA, and creating the `MyHomePage` object.

### Q25. What is the teardown phase of a fixture?

**Answer:** The teardown phase is the code executed after `await use(value)` returns, which happens after the test has finished using the fixture. Cleanup logic can be placed there.

### Q26. Does the current custom fixture contain explicit teardown code?

**Answer:** No. It calls `await use(homePage)` but has no additional cleanup statements after that line.

### Q27. When does code after `await use(homePage)` execute?

**Answer:** It executes after the test has completed using the provided fixture value.

### Q28. Does `await use(homePage)` call the test method directly?

**Answer:** No. It provides the `homePage` value to the test that requested the fixture. Playwright manages the fixture and test lifecycle.

---

## 6. Understanding the project setup flow

### Q29. What is the first action performed by the custom fixture?

**Answer:** It opens the application using `await page.goto("/")`.

### Q30. Why is `page.goto("/")` used?

**Answer:** It navigates to the root path relative to the configured base URL. The Playwright configuration must define the correct `baseURL` for this relative URL to work.

### Q31. Why is `LoginPage` imported?

**Answer:** The fixture uses the `LoginPage` class to perform the login operation as part of the common setup.

### Q32. Explain this statement:

```typescript
const loginPage = new LoginPage(page);
```

**Answer:** It creates a `LoginPage` object and passes the built-in page fixture to its constructor.

### Q33. What does `await loginPage.login()` do?

**Answer:** It calls the login method defined in the `LoginPage` class and waits for that asynchronous operation to complete.

### Q34. Why is `WelcomePage` imported?

**Answer:** The fixture uses `WelcomePage` to navigate to the CRM/SFA area after login.

### Q35. What does `await welcomePage.clickCrmsfa()` do?

**Answer:** It invokes the `clickCrmsfa()` method of the `WelcomePage` object and waits for the navigation action to complete.

### Q36. Why is `MyHomePage` created after CRM/SFA navigation?

**Answer:** The fixture prepares the `MyHomePage` object after completing the common navigation steps. The test then receives this object as the starting point for its functionality.

### Q37. Why is the same `page` passed to all three page classes?

**Answer:** All three page objects need to interact with the same browser page used by the test. Passing the same page reference connects them to that browser tab.

---

## 7. Test consumption questions

### Q38. How does a test request a custom fixture?

**Answer:** It includes the fixture name in the test callback parameter, for example:

```typescript
test("Verify Leads functionality", async ({ myHomePage }) => {
  await myHomePage.clickLeads();
});
```

### Q39. What happens when the test requests `myHomePage`?

**Answer:** Playwright runs the fixture setup, provides the built-in page fixture, completes the application setup, and supplies the `MyHomePage` object to the test through `use()`.

### Q40. Does the test need to perform login again?

**Answer:** Not when it uses this fixture. The fixture already performs the login before providing `myHomePage`.

### Q41. What is the purpose of `myHomePage.clickLeads()`?

**Answer:** It calls the `clickLeads()` method on the `MyHomePage` object supplied by the fixture. The method implementation is defined in the `MyHomePage` class.

### Q42. Can multiple tests use the same custom fixture?

**Answer:** Yes. Multiple tests can request `myHomePage`. Playwright manages the fixture lifecycle for each test according to the fixture's scope and dependencies.

### Q43. Why should tests import `test` from the custom fixture file?

**Answer:** They need to use the extended test object where `myHomePage` has been registered. Importing the original test object will not register this custom fixture.

---

## 8. `expect` export questions

### Q44. Explain this statement:

```typescript
export { expect } from "@playwright/test";
```

**Answer:** It re-exports Playwright Test's `expect` assertion function from the custom fixture module. Test files can import both `test` and `expect` from the same module.

### Q45. Does exporting `expect` create a new assertion library?

**Answer:** No. It re-exports the existing `expect` from `@playwright/test`.

### Q46. Is `expect` used in the shown Leads test?

**Answer:** No. It is imported, but the shown test body only calls `myHomePage.clickLeads()`. An assertion should be added to verify the expected result.

---

## 9. Scenario-based interview questions

### Q47. Five test cases need to start from the CRM/SFA home page. How would you avoid repeating login and navigation?

**Answer:** Create a custom fixture that performs the common navigation and login steps and provides a `MyHomePage` object to each test. Each test can request `myHomePage` and focus on its own functionality.

### Q48. A test reports that `myHomePage` is not a recognized fixture. What would you check?

**Answer:**

- Confirm the test imports `test` from the custom fixture module.
- Confirm the fixture is registered through `base.extend<MyFixtures>()`.
- Confirm `myHomePage` is spelled consistently in the type, implementation, and test parameter.
- Confirm the fixture module path is correct.

### Q49. The application opens, but the test fails during login. What would you investigate?

**Answer:** Check the `LoginPage` locators, credentials/test data, login method, application response, and any navigation or validation behavior. Review the Playwright error and trace to identify the failed action.

### Q50. The login succeeds, but CRM/SFA navigation fails. What would you investigate?

**Answer:** Check whether the Welcome page is displayed, whether the locator used by `clickCrmsfa()` is correct, whether the element is available and enabled, and whether the method waits for any required navigation.

### Q51. The fixture uses `page.goto("/")`, but navigation fails. What would you check?

**Answer:** Verify that `baseURL` is configured correctly in `playwright.config.ts` and that the application root path is reachable.

### Q52. You need to close a resource after the test completes. Where would you add the cleanup code?

**Answer:** Add it after `await use(homePage)`. That code runs after the test has finished using the fixture. The exact cleanup depends on the resource being managed.

### Q53. A test uses the custom fixture but needs a different user role. What could you do?

**Answer:** Design a separate fixture or parameterize the setup so it can authenticate with the required role. Keep the role-specific setup clear and avoid hard-coding sensitive credentials.

### Q54. Why is a custom fixture better than copying the same login code into every test?

**Answer:** It centralizes repeated setup, reduces duplication, improves consistency, and keeps test cases focused on their individual scenarios.

---

## 10. Practical coding questions

### Q55. How do you add another custom fixture property to `MyFixtures`?

**Answer:** Add another property with its appropriate TypeScript type to the `MyFixtures` type, then register its implementation in the object passed to `base.extend()`.

### Q56. How do you add cleanup after the test uses `homePage`?

**Answer:** Place the cleanup operation after `await use(homePage)`. It will run after the test has completed.

Illustrative structure:

```typescript
myHomePage: async ({ page }, use) => {
  // Prepare the value required by the test.
  const homePage = new MyHomePage(page);

  // Provide the value to the test and wait for the test to finish.
  await use(homePage);

  // Add required cleanup here.
}
```

### Q57. How would you write a test that uses `myHomePage`?

**Answer:**

```typescript
import { test, expect } from "../fixtures/MyFixture";

test("Verify Leads functionality", async ({ myHomePage }) => {
  // Perform the Leads page action using the supplied page object.
  await myHomePage.clickLeads();

  // Add an assertion for the expected result of the action.
});
```

### Q58. What is the difference between creating a page object and providing it through a fixture?

**Answer:** Creating a page object constructs the class instance. Providing it through `use()` makes that instance available to the test as a fixture value and allows Playwright to manage its lifecycle.

---

## 11. Quick revision table

| Concept | Meaning in this project |
|---|---|
| Fixture | Reusable setup mechanism |
| Built-in fixture | `page` |
| Custom fixture | `myHomePage` |
| `base` | Original Playwright test object |
| `base.extend()` | Adds custom fixtures |
| `MyFixtures` | Type definition for custom fixture values |
| `myHomePage` | Fixture name requested by a test |
| `MyHomePage` | Page object class/type supplied by the fixture |
| `use()` | Provides the fixture value to the test |
| Setup | Code before `await use(...)` |
| Teardown | Code after `await use(...)` |
| `LoginPage` | Performs login |
| `WelcomePage` | Navigates to CRM/SFA |
| `expect` | Playwright assertion API re-exported by the fixture module |

## 12. Candidate evaluation guide

| Skill level | Expected understanding |
|---|---|
| Strong | Explains `base.extend`, generic typing, built-in fixture dependency, setup/use/teardown lifecycle, and how the test consumes the custom fixture |
| Good | Understands the login/navigation setup and can explain how the page object reaches the test |
| Needs improvement | Understands the code line by line but struggles to explain `use()` or why the extended test object must be imported |
| Weak | Cannot distinguish built-in and custom fixtures or explain how the test receives `myHomePage` |

### What a strong candidate should be able to explain

1. Why the original Playwright `test` is imported as `base`.
2. How `base.extend<MyFixtures>()` registers the custom fixture.
3. How the built-in `page` fixture is injected into the custom fixture.
4. Why login and CRM/SFA navigation are done before `use()`.
5. How `await use(homePage)` passes the page object to the test.
6. When teardown code would execute.
7. Why tests must import the extended `test` object.
8. Why an assertion is still needed after performing a UI action.
