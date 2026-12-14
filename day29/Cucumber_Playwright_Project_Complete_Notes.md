# Cucumber with Playwright and TypeScript – Project Notes

## 1. Project Overview

This project demonstrates **Cucumber BDD with Playwright and TypeScript** using the Leaftaps login functionality.

The project separates test scenarios from browser automation code:

- **Feature file:** describes login behaviour in Gherkin.
- **Step definition file:** maps each Gherkin step to TypeScript automation.
- **Playwright:** launches Chromium, creates a browser context and page, navigates to Leaftaps, and interacts with login fields.
- **Cucumber:** discovers and executes the scenarios and their matching step definitions.

The project currently contains two login scenarios:
1. Login with valid credentials.
2. Login with invalid credentials.

> These notes describe the uploaded project as it exists. Items identified as improvements are not presented as already implemented.

## 2. Project Structure

```text
Cucumber_WD_Nov/
├── package.json
├── package-lock.json
├── playwright.config.ts
├── tsconfig.json
├── src/
│   ├── features/
│   │   └── login.feature
│   └── steps/
│       └── login.steps.ts
└── tests/
    └── example.spec.ts
```

| File / folder | Purpose in this project |
|---|---|
| `package.json` | Defines dependencies and npm scripts for Cucumber execution. |
| `src/features/login.feature` | Contains the Leaftaps login scenarios in Gherkin. |
| `src/steps/login.steps.ts` | Implements the Given, When and Then steps using Playwright. |
| `tsconfig.json` | Configures TypeScript compilation, module handling and strict type checking. |
| `playwright.config.ts` | Contains Playwright Test runner configuration for the separate `tests` directory. |
| `tests/example.spec.ts` | Contains the default Playwright Test examples; it is not the Cucumber login scenario. |

## 3. Technologies and Dependencies

The uploaded `package.json` includes:

| Dependency | Purpose |
|---|---|
| `@cucumber/cucumber` | Runs Gherkin scenarios and resolves step definitions. |
| `playwright` | Provides browser automation APIs such as `chromium`, `Browser` and `Page`. |
| `@playwright/test` | Provides the Playwright Test runner and its assertions/fixtures for the separate example test. |
| `typescript` | Adds TypeScript support. |
| `ts-node` | Provides TypeScript execution support in Node.js workflows. |
| `@types/node` | Provides Node.js type definitions. |

### Install dependencies

Run this command from the project root:

```bash
npm install
```

### Install Playwright browsers

The project uses Playwright. Install the supported browser binaries with:

```bash
npx playwright install
```

To install browser operating-system dependencies on supported Linux environments:

```bash
npx playwright install --with-deps
```

## 4. Understanding the Feature File

File: `src/features/login.feature`

The feature begins with:

```gherkin
Feature: Login function of Leaftaps application
```

`Feature` gives the high-level business functionality being tested.

### Scenario 1 – Valid login

```gherkin
Scenario: Login with Valid credentials

Given The user launched the browser and load the url
Given The user Entered the username as Demosalesmanager
Given The user Entered the password as crmsfa
When The user Clicked on the Login button
Then The User should be loggedin to the application
```

Meaning of the steps:

1. Launch a browser and open the Leaftaps login page.
2. Enter the valid username `Demosalesmanager`.
3. Enter the valid password `crmsfa`.
4. Click Login.
5. Verify that the user has logged in.

**Current implementation note:** The final Then step only prints a message. It does not yet verify a URL, page heading, dashboard element, or another observable login-success condition.

### Scenario 2 – Invalid login

```gherkin
Scenario: Login with InValid credentials

Given The user launched the browser and load the url
Given The user Entered the username as Demo
Given The user Entered the password as crm
When The user Clicked on the Login button
Then The User should get error message
```

Meaning of the steps:

1. Open the Leaftaps login page.
2. Enter the invalid username `Demo`.
3. Enter the invalid password `crm`.
4. Click Login.
5. Verify that an error message is displayed.

**Current implementation note:** The final Then step only prints a message. It does not locate or assert the actual error message.

## 5. Understanding Step Definitions

File: `src/steps/login.steps.ts`

The step definition file imports Cucumber functions and Playwright browser types:

```typescript
import { Given, When, Then } from "@cucumber/cucumber";
import { chromium, Browser, Page } from "playwright";
```

- `Given`, `When`, and `Then` register functions against Gherkin step text.
- `chromium` launches the Chromium browser.
- `Browser` is the TypeScript type for a browser instance.
- `Page` is the TypeScript type for a browser tab/page.

### Shared variables

```typescript
let browser: Browser;
let page: Page;
```

These variables are declared outside the step functions so multiple step definitions in the same module can access the browser and page created by the launch step.

**Important:** Module-level shared variables are suitable for a simple demonstration, but can cause state-sharing problems when scenarios run in parallel. A Cucumber World or a properly scoped custom World is a stronger approach for larger projects.

### Browser launch and navigation

The project implements:

```typescript
browser = await chromium.launch({ headless: false });

const context = await browser.newContext();

page = await context.newPage();

await page.goto("https://leaftaps.com/opentaps/control/main", {
  timeout: 10000
});
```

Explanation:

1. `chromium.launch({ headless: false })` launches a visible Chromium browser.
2. `browser.newContext()` creates an isolated browser context.
3. `context.newPage()` opens a page in that context.
4. `page.goto()` navigates to the Leaftaps login URL.
5. The navigation timeout is configured as 10,000 milliseconds.

The project does not currently show a matching `After` hook that closes the browser/context after each scenario. Add scenario cleanup to avoid leaving browser processes open.

### Entering the username

The valid-username step uses:

```typescript
await page.getByRole("textbox", { name: "Username" })
  .fill("Demosalesmanager");
```

`getByRole()` locates an element using its accessible role and name. `fill()` replaces the field's existing value with the supplied text.

The invalid-username step currently fills `"De"`:

```typescript
await page.getByRole("textbox", { name: "Username" }).fill("De");
```

The feature text says the username is `Demo`, but the implementation enters `De`. This is a mismatch between the scenario wording and the step implementation.

### Entering the password

The valid-password step fills `crmsfa`:

```typescript
await page.getByRole("textbox", { name: "Password" }).fill("crmsfa");
```

The invalid-password step currently fills `"c"`:

```typescript
await page.getByRole("textbox", { name: "Password" }).fill("c");
```

The feature text says the password is `crm`, but the implementation enters `c`. This is another mismatch.

### Clicking Login

```typescript
await page.getByRole("button", { name: "Login" }).click();
```

This locates the Login button by its accessible role and name, then clicks it.

### Current Then steps

The project currently uses `console.log()` in both Then steps. A log message is not a test assertion. A test can print “logged in” even if the application did not log in.

A meaningful verification should inspect the actual application state, for example:
- a known post-login URL,
- a dashboard heading or element,
- a visible error message for invalid credentials.

Choose locators and expected text only after confirming the current application UI.

## 6. Gherkin Keywords

| Keyword | Purpose | Project example |
|---|---|---|
| `Feature` | Describes the functionality under test. | `Feature: Login function...` |
| `Scenario` | Defines one test flow. | `Scenario: Login with Valid credentials` |
| `Given` | Describes the initial context or precondition. | Launch browser and enter username. |
| `When` | Describes the action. | Click Login. |
| `Then` | Describes the expected outcome. | User should be logged in. |

`And` and `But` can make scenarios more readable when continuing the same type of step. The current feature uses repeated `Given` keywords.

## 7. How Cucumber Connects the Feature and Step Definition

Cucumber reads a step such as:

```gherkin
When The user Clicked on the Login button
```

It searches for a matching step definition:

```typescript
When("The user Clicked on the Login button", async function () {
  await page.getByRole("button", { name: "Login" }).click();
});
```

The step text must match the registered expression. Cucumber then executes the function associated with that step.

The feature file contains the business-readable scenario; the step definition contains the automation implementation.

## 8. Running the Cucumber Project

The uploaded `package.json` defines these scripts:

```json
{
  "scripts": {
    "test:cucumber": "cucumber-js src/features/**/*.feature",
    "test:login": "cucumber-js src/features/login.feature",
    "test:dry": "cucumber-js src/features/login.feature --dry-run"
  }
}
```

Run them from the project root:

| Command | Purpose |
|---|---|
| `npm run test:cucumber` | Runs feature files matching the configured glob. |
| `npm run test:login` | Runs the `login.feature` file. |
| `npm run test:dry` | Performs a dry run: checks step matching without executing the step code. |

### TypeScript execution configuration

The package scripts shown in the uploaded `package.json` do not explicitly show a `--require-module ts-node/register` or a Cucumber configuration file. The step definitions are `.ts` files. If Cucumber does not load TypeScript step definitions in the current environment, configure the Cucumber command to register `ts-node` and load the step file, for example:

```bash
npx cucumber-js src/features/login.feature --require-module ts-node/register --require src/steps/**/*.ts
```

Check the installed Cucumber version and command behaviour if the option syntax differs. The current package scripts should be tested in the actual workspace before assuming TypeScript loading is configured.

## 9. `tsconfig.json`

The uploaded configuration includes:

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "CommonJS",
    "moduleResolution": "Node",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "types": ["node"]
  },
  "include": ["src/**/*.ts"]
}
```

| Option | Meaning |
|---|---|
| `target: ES2020` | Sets the JavaScript language target. |
| `module: CommonJS` | Uses CommonJS module output. |
| `moduleResolution: Node` | Uses Node-style module resolution. |
| `strict: true` | Enables strict TypeScript checks. |
| `esModuleInterop: true` | Improves interoperability with CommonJS modules. |
| `skipLibCheck: true` | Skips type checking of declaration files. |
| `types: ["node"]` | Includes Node.js type definitions. |
| `include` | Includes TypeScript files under `src`. |

## 10. `playwright.config.ts` and the Cucumber Runner

The project also contains `playwright.config.ts`. It imports `defineConfig` and `devices` from `@playwright/test`, sets `testDir` to `./tests`, configures an HTML reporter, retries, workers, trace collection, and Chromium/Firefox/WebKit projects.

**Important distinction:** The Cucumber scripts in `package.json` run `cucumber-js`. They do not run through the Playwright Test runner. Therefore, Playwright Test configuration options such as `testDir`, `projects`, `fullyParallel`, `retries`, and the HTML reporter do not automatically configure the Cucumber run.

The `tests/example.spec.ts` file is a separate Playwright Test example. It is not the Leaftaps Cucumber feature.

## 11. Current Project Flow

```text
npm run test:login
        |
        v
Cucumber loads login.feature
        |
        v
Cucumber reads each Gherkin step
        |
        v
Matching step definition is located
        |
        v
Playwright launches Chromium
        |
        v
Browser context and page are created
        |
        v
Leaftaps login page is opened
        |
        v
Username and password are entered
        |
        v
Login button is clicked
        |
        v
Then step runs
        |
        v
Current code prints a message
```

The final verification in the current project should be strengthened with real assertions.

## 12. Recommended Improvements

These are recommendations based on the uploaded source files; they are not already implemented.

1. **Use parameterized steps:** Avoid creating separate step definitions for every username and password value.
2. **Use Scenario Outline and Examples:** Keep valid and invalid test data in the feature file.
3. **Correct the data mismatch:** The invalid scenario says `Demo` and `crm`, but the implementation enters `De` and `c`.
4. **Add real assertions:** Verify a real success indicator and a real error message.
5. **Add hooks:** Use `Before` and `After` hooks for browser setup and cleanup, or use another consistent lifecycle design.
6. **Use Cucumber World:** Store scenario-specific `browser`, `context`, and `page` in a World instance rather than module-level variables, especially when scaling or running scenarios in parallel.
7. **Avoid hard-coded credentials:** Use environment variables or a secure test-data source for credentials.
8. **Keep runner configuration clear:** Explicitly configure TypeScript step loading and document the Cucumber command.
9. **Separate the runners:** Keep Cucumber execution and Playwright Test execution clearly distinguished.
10. **Use meaningful scenario names:** For example, `Login succeeds with valid credentials` and `Login displays an error for invalid credentials`.

## 13. Key Interview Takeaways

- Cucumber is the BDD framework; Playwright performs browser automation.
- Gherkin scenarios are stored in `.feature` files.
- Step definitions connect Gherkin text to TypeScript functions.
- `Given` represents context/preconditions, `When` represents an action, and `Then` represents expected outcomes.
- `getByRole()` uses accessible role and name to locate elements.
- `fill()` enters text into an input.
- `click()` performs a click action.
- `Browser`, `Page`, and `chromium` come from Playwright.
- `playwright.config.ts` configures the Playwright Test runner, not automatically the Cucumber runner.
- A console message is not a validation; use an assertion against the application state.
