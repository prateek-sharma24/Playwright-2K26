# Playwright 2K26

A learning project for practicing browser automation with Playwright and TypeScript.

## Setup

Requirements: Node.js and npm.

```bash
npm install
npx playwright install chromium
```

## Running the tests

The Playwright Test configuration is in `playwright.config.ts`. It discovers tests under `tests/`, uses Chromium with a desktop Chrome device profile, and writes an HTML report.

```bash
# Run all discovered Playwright tests (headless by default)
npx playwright test

# Run one spec
npx playwright test tests/01_Playwright_Basics/01_example.spec.ts
npx playwright test tests/01_Playwright_Basics/04_tta-verify.spec.ts

# Show the browser while tests run
npx playwright test --headed

# See discovered tests without running them
npx playwright test --list

# Open the HTML report after a run
npx playwright show-report
```

The browser is headless by default. Use `--headed` to show it for a run, or set `use.headless` to `false` in `playwright.config.ts` to make headed mode the default.

## Examples covered so far

| File | Concepts |
| --- | --- |
| `tests/01_Playwright_Basics/01_example.spec.ts` | Playwright Test's `test` and `expect`, the `page` fixture, navigation with `page.goto()`, and a title assertion with `toHaveTitle()`. |
| `tests/01_Playwright_Basics/02_multiple_context.ts` | Launching Chromium in headed mode, creating separate browser contexts and pages for independent Admin and Viewer sessions, and navigating both to a login page. This example is currently unfinished: it ends with an incomplete `await` and does not close all resources, so it is not runnable yet. |
| `tests/01_Playwright_Basics/03_normal_pw.ts` | Using Playwright's browser API directly: launch Chromium, create a browser context and page, navigate, read the page title, and close the page, context, and browser. |
| `tests/01_Playwright_Basics/04_tta-verify.spec.ts` | Using the Playwright Test `page` fixture to navigate to `https://sdet.live`. This currently checks navigation only; it has no explicit assertion. |

The `.spec.ts` files are Playwright Test tests. The `.ts` files without `.spec` are standalone learning examples and are not picked up by `npx playwright test` by default.
