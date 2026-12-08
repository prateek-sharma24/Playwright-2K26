# Playwright 2K26

A learning project for practicing browser automation with Playwright and TypeScript. The examples cover basic tests, test annotations, browser contexts, codegen-style interactions, and locator/navigation options.

## Setup

Requirements: Node.js and npm.

```bash
npm install
npx playwright install chromium
```

## Running tests

Playwright is configured in `playwright.config.ts` to discover tests under `tests/`. The configured project uses Chromium with a desktop Chrome device profile, runs tests in parallel, and generates an HTML report. Browsers run headless by default.

```bash
# Run discovered tests
npx playwright test

# Run a specific test file
npx playwright test tests/01_Playwright_Basics/01_example.spec.ts
npx playwright test tests/05_Locator_Commands/10_TC_Navigate.spec.ts

# Show the browser
npx playwright test --headed

# List discovered tests without running them
npx playwright test --list

# Open the HTML report after a run
npx playwright show-report
```

**Focused-test note:** `tests/02_Test_Anotations/06_TTA_Anotations.spec.ts` currently contains `test.only(...)`. This intentionally focuses execution on that test, so other tests are skipped when running the suite. Remove `.only` (use `test(...)`) to run the full suite. CI is configured to fail if a `.only` remains.

## Examples

| File | Concepts |
| --- | --- |
| `tests/01_Playwright_Basics/01_example.spec.ts` | Playwright Test fixtures, navigation, and a page-title assertion. |
| `tests/01_Playwright_Basics/02_multiple_context.ts` | Launching Chromium in headed mode and using separate Admin and Viewer browser contexts. This standalone example closes both contexts and the browser. |
| `tests/01_Playwright_Basics/03_normal_pw.ts` | Using the Playwright browser API to launch Chromium, create a context and page, navigate, and close resources. |
| `tests/01_Playwright_Basics/04_tta-verify.spec.ts` | Navigating to the Testing Academy site with the `page` fixture. |
| `tests/02_Test_Anotations/06_TTA_Anotations.spec.ts` | `test.skip`, `test.only`, `test.fail`, `test.fixme`, and `test.slow` annotations. |
| `tests/02_Test_Anotations/07_TTA_Describe.spec.ts` | Grouping related tests with `test.describe`, plus skipped and fixme tests. |
| `tests/03_Playwright_Codegen/05_TTA_Cart_Codegen.spec.ts` | Recorded-style interactions with the Testing Academy cart login form. |
| `tests/04_BCP_Browser_Context_Page/08_BCP_Example.spec.ts` | Launching Chromium and creating a browser context and page. This file defines a standalone function rather than registering a Playwright Test case. |
| `tests/04_BCP_Browser_Context_Page/09_TC_TTA_Cart_FullHD_iPhone.spec.ts` | Custom desktop context settings and an iPhone-style mobile context. |
| `tests/05_Locator_Commands/10_TC_Navigate.spec.ts` | Navigation options including timeout, `waitUntil`, and `referer`. |
| `tests/HomeWork/03_Login.spec.ts` | Fills and submits the Testing Academy login form; a post-login assertion is still pending. |
| `tests/HomeWork/04_Katlon.spec.ts` | Logs in to the Katalon Cura demo and verifies the appointment-page redirect. |

The standalone `.ts` examples are not discovered as tests by `npx playwright test`. The `.spec.ts` files are discovered by Playwright Test; the browser-context example noted above does not currently register a test case.
