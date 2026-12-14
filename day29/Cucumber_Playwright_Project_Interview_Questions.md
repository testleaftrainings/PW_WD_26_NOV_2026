# Cucumber with Playwright and TypeScript – Interview Questions and Answers

## Section 1: Project Overview

### 1. Explain the automation project you have worked on.

**Answer:**

I have worked on a Cucumber BDD project integrated with Playwright and TypeScript. In this project, we automate the login functionality of the Leaftaps application. The scenarios are written in Gherkin in a `.feature` file, and the corresponding step definitions are implemented in TypeScript using Playwright. The automation launches Chromium, opens the Leaftaps login page, enters credentials, and clicks the Login button.

In the current sample project, there are two scenarios: valid login and invalid login.

### 2. Why did you use Cucumber with Playwright?

**Answer:**

Cucumber allows us to express test scenarios in business-readable Gherkin syntax. Playwright provides browser automation capabilities. Combining them allows business-readable scenarios to be connected to browser automation code through step definitions.

### 3. What is the role of Cucumber in this project?

**Answer:**

Cucumber reads the `.feature` file, identifies the Gherkin steps, finds matching step definitions, and executes those functions.

### 4. What is the role of Playwright?

**Answer:**

Playwright launches the browser and performs browser interactions such as navigation, locating elements, filling fields, and clicking buttons.

### 5. What is the role of TypeScript?

**Answer:**

TypeScript provides static typing. In this project, `Browser` and `Page` types are used to declare the browser and page variables.

### 6. Explain the project folder structure.

**Answer:**

- `src/features/login.feature` contains the login scenarios.
- `src/steps/login.steps.ts` contains the step definitions.
- `package.json` contains dependencies and npm scripts.
- `tsconfig.json` contains TypeScript compiler settings.
- `playwright.config.ts` contains Playwright Test runner configuration for the separate `tests` folder.
- `tests/example.spec.ts` contains default Playwright Test examples and is separate from the Cucumber login flow.

### 7. What is BDD?

**Answer:**

BDD stands for Behaviour-Driven Development. It encourages teams to describe application behaviour using examples that can be understood by developers, testers, and business stakeholders.

### 8. What is Gherkin?

**Answer:**

Gherkin is the language used to write Cucumber scenarios. It uses keywords such as `Feature`, `Scenario`, `Given`, `When`, `Then`, `And`, and `But`.

## Section 2: Feature Files and Gherkin

### 9. What is a feature file?

**Answer:**

A feature file is a `.feature` file that contains application behaviour and test scenarios in Gherkin syntax. In this project, `login.feature` describes valid and invalid login behaviour for Leaftaps.

### 10. What is the purpose of the Feature keyword?

**Answer:**

`Feature` describes the high-level functionality being tested. Example: `Feature: Login function of Leaftaps application`.

### 11. What is a Scenario?

**Answer:**

A Scenario represents one test case or one example of application behaviour. The project has a valid-login scenario and an invalid-login scenario.

### 12. Explain Given, When, and Then.

**Answer:**

- `Given` describes the initial context or precondition.
- `When` describes the action performed.
- `Then` describes the expected outcome.

For this project, opening Leaftaps and entering credentials are Given steps, clicking Login is the When step, and checking the login result is the Then step.

### 13. Can we use multiple Given steps in one scenario?

**Answer:**

Yes. A scenario can contain multiple Given steps when there are multiple preconditions or setup actions. `And` can also be used to make consecutive steps more readable.

### 14. What is the difference between Scenario and Scenario Outline?

**Answer:**

A Scenario represents one concrete example. A Scenario Outline is used to execute the same steps with multiple sets of data supplied through an `Examples` table.

### 15. How would you avoid writing separate scenarios for every username and password?

**Answer:**

I would use a Scenario Outline with placeholders such as `<username>` and `<password>`, and provide multiple rows in the Examples table. The step definitions would accept those values as parameters.

### 16. What is the Examples keyword?

**Answer:**

`Examples` provides the data rows used by a Scenario Outline. Each row runs the scenario with a different set of values.

### 17. What is the difference between And and But?

**Answer:**

Both are used to improve readability. `And` continues a sequence of similar steps, while `But` highlights a contrasting or negative condition. They do not introduce a different execution mechanism.

## Section 3: Step Definitions

### 18. What is a step definition?

**Answer:**

A step definition is a TypeScript or JavaScript function that is associated with a Gherkin step. Cucumber executes the function when it finds a matching step in the feature file.

### 19. Which Cucumber functions are imported in this project?

**Answer:**

The project imports `Given`, `When`, and `Then` from `@cucumber/cucumber`.

### 20. How does Cucumber identify the correct step definition?

**Answer:**

Cucumber matches the text or expression in the feature step against the expressions registered in the step definition file. The matching function is then executed.

### 21. What happens if a step does not have a matching step definition?

**Answer:**

Cucumber reports the step as undefined and the scenario cannot complete successfully as a fully implemented scenario.

### 22. Can one step definition be reused in multiple scenarios?

**Answer:**

Yes. If multiple scenarios contain the same step text or matching expression, Cucumber can reuse the same step definition.

### 23. Why do we use async and await in the step definitions?

**Answer:**

Playwright browser operations are asynchronous. `async` allows the function to use `await`, and `await` ensures the operation completes before the next statement executes.

### 24. Why are browser and page declared outside the step functions in this sample?

**Answer:**

They are declared at module level so the browser and page created in one step definition can be accessed by other step definitions in the same module. This is simple for a demonstration, but scenario-scoped World state is a better design for larger or parallel test suites.

## Section 4: Playwright Concepts Used

### 25. What is Chromium?

**Answer:**

Chromium is an open-source browser project. Playwright provides the `chromium` browser type to launch Chromium-based browser automation sessions.

### 26. Explain `chromium.launch({ headless: false })`.

**Answer:**

It launches Chromium in headed mode, meaning the browser window is visible while the test runs.

### 27. What is the difference between headed and headless execution?

**Answer:**

In headed mode, the browser UI is visible. In headless mode, the browser runs without displaying a visible UI. Headless execution is commonly used in CI environments.

### 28. What is a BrowserContext?

**Answer:**

A BrowserContext is an isolated browser session. It can maintain its own cookies, local storage, and session state, separate from other contexts.

### 29. Why does the project call `browser.newContext()`?

**Answer:**

It creates an isolated browser context before creating the page. This helps separate browser session state.

### 30. What does `context.newPage()` do?

**Answer:**

It creates a new page (tab) inside the browser context.

### 31. What does `page.goto()` do?

**Answer:**

It navigates the page to the supplied URL. In this project, it opens the Leaftaps login page.

### 32. What does the `timeout: 10000` option mean in `page.goto()`?

**Answer:**

It sets the navigation operation's timeout to 10,000 milliseconds, or 10 seconds. If the navigation does not meet the relevant completion condition within that period, Playwright can time out.

### 33. What is `getByRole()`?

**Answer:**

`getByRole()` is a Playwright locator that finds an element by its accessible role and, optionally, accessible name. The project uses it to locate the Username textbox, Password field, and Login button.

### 34. Explain `getByRole("textbox", { name: "Username" })`.

**Answer:**

It locates an element exposed with the textbox role and accessible name `Username`.

### 35. What is the difference between fill() and type()?

**Answer:**

`fill()` sets the input value, replacing existing content. `pressSequentially()` or keyboard typing APIs simulate sequential key input. For ordinary form entry, `fill()` is usually the simpler choice.

### 36. What does click() do?

**Answer:**

`click()` performs a click action on the located element. In this project, it clicks the Login button.

## Section 5: Project Configuration and Execution

### 37. What is the purpose of package.json?

**Answer:**

`package.json` stores project metadata, dependencies, and scripts. In this project, it defines Cucumber and Playwright dependencies and scripts to run the Cucumber feature.

### 38. Which npm scripts are available in this project?

**Answer:**

- `npm run test:cucumber` runs feature files matching the configured glob.
- `npm run test:login` runs `src/features/login.feature`.
- `npm run test:dry` performs a Cucumber dry run for the login feature.

### 39. What is a Cucumber dry run?

**Answer:**

A dry run checks whether feature steps can be matched to step definitions without executing the step implementation code. It is useful for identifying undefined or unmatched steps.

### 40. What is tsconfig.json?

**Answer:**

It is the TypeScript compiler configuration file. This project sets the target to ES2020, uses CommonJS modules, enables strict type checking, and includes TypeScript files under `src`.

### 41. What is the purpose of ts-node?

**Answer:**

`ts-node` enables TypeScript files to be executed through Node.js workflows without first manually compiling them to JavaScript. The Cucumber command must still be configured to register the TypeScript loader and load the step files.

### 42. What is the purpose of playwright.config.ts?

**Answer:**

In this uploaded project, it configures the Playwright Test runner for the `tests` directory. It sets projects for Chromium, Firefox, and WebKit, an HTML reporter, retries and trace settings. The Cucumber npm scripts call `cucumber-js`, so these Playwright Test runner settings do not automatically configure Cucumber execution.

### 43. Does Cucumber use the Playwright Test runner fixtures automatically?

**Answer:**

No. Cucumber and Playwright Test are separate test runners. The Cucumber step definitions in this project launch and manage Playwright directly. Playwright Test fixtures such as the built-in `page` fixture are not automatically injected into Cucumber steps.

### 44. Why is there a tests/example.spec.ts file?

**Answer:**

It contains the default Playwright Test examples. It is separate from the Leaftaps Cucumber feature and is run through the Playwright Test runner, not through the Cucumber scripts shown in `package.json`.

## Section 6: Assertions and Validation

### 45. Is console.log() enough to validate a test scenario?

**Answer:**

No. `console.log()` only prints a message. It does not verify the application state. A test should use an assertion against a real application condition, such as a visible dashboard element or an error message.

### 46. How would you validate successful login?

**Answer:**

I would identify a reliable element or URL that appears after successful login and assert that it is visible or matches the expected value. The exact locator should be confirmed against the current Leaftaps UI.

### 47. How would you validate invalid login?

**Answer:**

I would identify the actual error message displayed by Leaftaps and use a Playwright assertion such as `await expect(errorLocator).toBeVisible()` or an appropriate text assertion.

### 48. Why should Then steps contain assertions?

**Answer:**

The Then step represents the expected outcome. An assertion makes the test verify that the expected outcome actually occurred rather than simply printing that it occurred.

## Section 7: Hooks, State, and Framework Design

### 49. What are Cucumber hooks?

**Answer:**

Hooks are lifecycle functions that run at defined points in scenario execution. Common examples are `Before` and `After`. They are used for setup and cleanup.

### 50. Why should we use an After hook in this project?

**Answer:**

The current project launches a browser but does not show a cleanup hook. An `After` hook can close the browser or context after each scenario to avoid leaving browser processes open.

### 51. What is Cucumber World?

**Answer:**

World is a scenario-scoped context object provided by Cucumber. It can store data and objects that step definitions need to share during one scenario, such as a page or browser context.

### 52. Why is World preferable to module-level page variables in a larger framework?

**Answer:**

World keeps scenario state separate. Module-level variables may be shared by multiple scenarios and can create conflicts, particularly when scenarios execute in parallel.

### 53. What problem can occur if scenarios run in parallel with the current module-level page variable?

**Answer:**

Multiple scenarios may overwrite or use the same shared `page` variable. One scenario could interact with another scenario's page, causing unreliable results. Scenario-scoped state avoids this shared-variable problem.

### 54. What is the purpose of a Before hook?

**Answer:**

A Before hook runs before each scenario and can perform setup tasks such as launching a browser, creating a context, and opening a page.

### 55. What is the purpose of an After hook?

**Answer:**

An After hook runs after a scenario and can perform cleanup tasks such as closing the context or browser and collecting evidence when needed.

## Section 8: Scenario-Based Questions

### 56. The feature file says the invalid username is Demo, but the browser enters De. What is the issue?

**Answer:**

There is a mismatch between the Gherkin scenario and the step definition implementation. The feature says `Demo`, but the step definition fills `De`. I would correct the step implementation or the feature data so both represent the intended test input.

### 57. The feature file says the invalid password is crm, but the step definition enters c. What would you do?

**Answer:**

I would correct the mismatch. The step definition currently fills `c`, while the feature says `crm`. The implementation should use the intended scenario data.

### 58. How can you pass different usernames and passwords without creating separate step definitions?

**Answer:**

I would create parameterized Cucumber expressions or regular-expression capture groups in the step definitions, then pass the values from the feature file. A Scenario Outline with Examples is useful when running the same flow with multiple data sets.

### 59. The browser remains open after a test. How would you fix it?

**Answer:**

I would add an `After` hook to close the browser context and browser, or implement equivalent cleanup in the framework lifecycle.

### 60. The Cucumber command does not recognize TypeScript step definitions. What would you check?

**Answer:**

I would check that the step-definition files are included in the Cucumber command and that the TypeScript runtime loader is registered. The project includes `ts-node`, but the scripts shown in `package.json` do not explicitly show the loader or step-file require configuration.

### 61. The test prints “The user logged in” even when login fails. Why?

**Answer:**

Because the Then step only uses `console.log()`. It does not inspect the application. I would add a real assertion for a confirmed post-login element or URL.

### 62. Can playwright.config.ts control the Cucumber execution in this project?

**Answer:**

Not automatically. The Cucumber scripts invoke `cucumber-js`, while `playwright.config.ts` is for the Playwright Test runner. Cucumber needs its own configuration for features, step definitions, TypeScript loading, hooks, and reporting.

### 63. How would you execute only the login feature?

**Answer:**

I would run `npm run test:login`, which is defined in the uploaded `package.json` to execute `src/features/login.feature`.

### 64. How would you execute all feature files?

**Answer:**

I would run `npm run test:cucumber`, which uses the feature-file glob defined in `package.json`.

## Section 9: Practical Coding and Design Questions

### 65. Write a parameterized username step.

**Answer:**

```typescript
// Import the Given function from Cucumber.
import { Given } from "@cucumber/cucumber";

// Register a step that captures the username supplied in the feature file.
Given("The user entered the username as {string}", async function (username: string) {
  // Fill the Username textbox with the captured value.
  await this.page.getByRole("textbox", { name: "Username" }).fill(username);
});
```

This example assumes the framework has implemented a custom World that exposes `this.page`. The uploaded project does not currently show that World implementation.

### 66. How would you write a Scenario Outline for valid and invalid login data?

**Answer:**

```gherkin
Feature: Leaftaps login

Scenario Outline: Login with different credentials
  Given The user launched the browser and load the url
  And The user entered the username as "<username>"
  And The user entered the password as "<password>"
  When The user clicked on the Login button
  Then The login result should be "<result>"

Examples:
  | username       | password | result  |
  | Demosalesmanager | crmsfa | success |
  | Demo             | crm    | failure |
```

The step definitions must be implemented to accept these values and verify the corresponding result. This is an example of a recommended design, not the current feature-file content.

### 67. How would you organize browser setup and cleanup?

**Answer:**

I would create a Cucumber World or another scenario-scoped state container. A `Before` hook would launch the browser and create the context/page. An `After` hook would close the context and browser. Step definitions would access the page through the World.

### 68. How would you manage credentials?

**Answer:**

I would avoid hard-coding sensitive credentials in feature files or source code. I would use environment variables or a secure secret-management mechanism and ensure secrets are not committed to source control.

### 69. How would you add screenshots on failure?

**Answer:**

I would use an `After` hook to check the scenario result. If the scenario failed, I would capture a screenshot from the scenario's page and attach it to the Cucumber report using the supported attachment API.

### 70. How would you make the framework maintainable?

**Answer:**

I would use reusable parameterized steps, scenario-scoped World state, hooks for lifecycle management, reliable assertions, secure test data, and a clear separation between feature files, step definitions, page objects, and configuration.

## Section 10: Quick Revision

| Topic | Key point |
|---|---|
| Cucumber | Executes Gherkin scenarios and matching step definitions. |
| Playwright | Performs browser automation. |
| TypeScript | Provides static typing. |
| Feature file | Contains Gherkin scenarios. |
| Step definition | Connects Gherkin steps to code. |
| Given | Context or precondition. |
| When | Action. |
| Then | Expected outcome. |
| Scenario Outline | Reuses a scenario with multiple data rows. |
| Examples | Supplies Scenario Outline data. |
| Browser | Browser instance. |
| BrowserContext | Isolated browser session. |
| Page | Browser tab/page. |
| `getByRole()` | Locates by accessible role and name. |
| `fill()` | Sets an input value. |
| `click()` | Performs a click. |
| `Before` | Scenario setup hook. |
| `After` | Scenario cleanup hook. |
| World | Scenario-scoped state. |
| Dry run | Checks step matching without executing step code. |
| `playwright.config.ts` | Configures Playwright Test runner, not Cucumber automatically. |

## Practice Tasks

1. Correct the invalid username and password mismatch in the current project.
2. Convert the two login scenarios into a Scenario Outline with Examples.
3. Add a real assertion for successful login.
4. Add a real assertion for the invalid-login error message.
5. Add browser setup and cleanup hooks.
6. Refactor module-level browser/page variables into scenario-scoped World state.
7. Configure the Cucumber command to load TypeScript step definitions.
8. Run the dry-run command and explain what it checks.
