# Playwright 2K26

A TypeScript practice project for Playwright Test. Start with the TTACart example to see how a test finds a form, submits a locked-out demo user, checks the alert, and records each step.

## Quick start

Install Node.js LTS and npm. Run these commands from the repository root in PowerShell. The first test needs no private credentials.

~~~powershell
npm ci
npx playwright install chromium
npx playwright test tests/08_CustomReporter/17_TTACart_CustomReporter.spec.ts --project=chromium
Start-Process .\tta-report\index.html
~~~

The examples visit live sites and require network access. The lockfile pins the installed versions of Playwright Test, Node types, dotenv, and the Allure tools.

## Choose a browser and test

[playwright.config.ts](playwright.config.ts) defines three projects. Browsers open in headed mode by default. The shared viewport is 1920 × 1080, though project device settings can override it. Install Microsoft Edge or Google Chrome locally before selecting their branded channels.

| Project | Browser |
| --- | --- |
| `chromium` | Playwright Chromium with the Desktop Chrome profile |
| `Microsoft Edge` | Desktop Edge on the `msedge` channel |
| `Google Chrome` | Desktop Chrome on the `chrome` channel |

~~~powershell
# Inspect discovery without opening browsers or replacing the latest TTA report
npx playwright test --list

# Run one test in a visible Edge window
npx playwright test tests/06_Playwright_Locators/15_PW_TTA_Cart.spec.ts --project="Microsoft Edge" --headed

# Filter the locator exercises by tag in Chrome
npx playwright test tests/06_Playwright_Locators --project="Google Chrome" --grep "@epic"

# Record interactions for a new exercise
npx playwright codegen https://app.thetestingacademy.com/playwright/ttacart/
~~~

**Before running the full suite** replace the active `test.only` in [the annotations exercise](tests/02_Test_Anotations/06_TTA_Anotations.spec.ts) with `test` and prepare the Wingify session below. Otherwise the focused example limits local runs and fails CI discovery. Selecting a specific file outside that exercise avoids the focus. Run `npx playwright test` to target all configured projects. Local runs use fully parallel execution and zero retries.

Examples 13, 16, and 24 call `page.pause()` in headed mode. Select **Resume** in Playwright Inspector to finish. The [VS Code launch profile](.vscode/launch.json) opens Chrome at `http://localhost:8080` and expects an existing local server.

## Explore link collections and web tables

Run examples 18–22 in Edge and open the report from that run.

~~~powershell
npx playwright test tests/09_Multiple_Element_Filters tests/10_WebTable --project="Microsoft Edge" --headed
Start-Process .\tta-report\index.html
~~~

The two exercises in `tests/10_WebTable` look up Helen Bennett in the customer table.

- **Example 21** builds an XPath for each cell in nested loops. It logs the country when it finds the name. It can pass even if the name is missing.
- **Example 22** uses `filter({ hasText: 'Helen Bennett' })` to find the row. Since Playwright indexes start at zero, `nth(2)` selects the third cell. The test logs the country and checks that the cell contains exactly `UK` with `toHaveText('UK')`.

Run either exercise separately in headed Edge.

~~~powershell
npx playwright test tests/10_WebTable/21_WebTable.spec.ts --project="Microsoft Edge" --headed
npx playwright test tests/10_WebTable/22_WT_PW_Filter.spec.ts --project="Microsoft Edge" --headed
~~~

### Run the employee table homework

Run both tests in Chromium, Edge, and Chrome, then open the combined TTA report.

~~~powershell
npx playwright test tests/HomeWork/06_WebTable_1.spec.ts tests/HomeWork/07_WebTable_2.spec.ts
Start-Process .\tta-report\index.html
~~~

The checkbox test selects the fifth row by position. The pagination test finds Luca Greco by name on page 2 and logs his role and email without asserting their values.

### Find an employee across pages

Run example 25 to search for Luca Greco and check his email and country. Example 26 extracts the search into a helper and prints the values. Both calls currently search for Luca Greco.

~~~powershell
npx playwright test tests/10_WebTable/25_WT_Pagination.spec.ts --project=chromium
~~~

## Run the dropdown exercises

Run all three exercises in Chromium, Microsoft Edge, and Google Chrome, or run only Level 2 in Edge.

~~~powershell
npx playwright test tests/11_Web_Select_DropDown --headed --workers=3
npx playwright test tests/11_Web_Select_DropDown/28_L2_Dropdown.spec.ts --project="Microsoft Edge" --headed
~~~

Example 27 uses `selectOption()` on a native `<select>`. Both Level 1 and Level 2 open custom menus and click options. In Level 2, the test closes the multi-select with Escape before checking both chips. It then types `del` and waits for the exact Delhi option to appear.

## Run the iframe and window tests

Use the first command to run all four exercises in Chromium. The second runs just the popup test across all configured browsers.

~~~powershell
npx playwright test tests/12_iframe_Windows --project=chromium
npx playwright test tests/12_iframe_Windows/32_Windows.spec.ts --workers=3
~~~

The nested iframe exercise uses `first().contentFrame()` to enter the first matching outer frame, then chains frame locators for the inner fields. The window test starts listening for the popup before clicking the link. After closing the child window, it uses the original `page` to check the parent heading.

## Run the JavaScript alert tests

These tests use [The Internet's JavaScript Alerts page](https://the-internet.herokuapp.com/javascript_alerts). Each test registers a one-time `dialog` listener before clicking the button, accepts the dialog, and checks the text in `#result`.

Run all three tests in Chromium, Microsoft Edge, and Google Chrome for nine executions. The second command runs just the prompt test in Chromium.

~~~powershell
npx playwright test tests/13_JS_Alerts --headed --workers=3 --output=test-results/js-alerts
npx playwright test tests/13_JS_Alerts/35_PromptAlertJs.spec.ts --project=chromium --headed
~~~

Open `tta-report/index.html` after the run to review the latest results. Use `tta-report/history.html` to compare earlier runs. See [Reports and debugging](#reports-and-debugging) for screenshots, videos, and traces.

## Run the OrangeHRM admin test

The [OrangeHRM test](tests/HomeWork/08_Orange_HRM.spec.ts) creates a dedicated employee and an enabled admin account on the shared demo site. It checks the role and status in the matching user row, then signs in through a separate browser session and verifies that the dashboard opens.

~~~powershell
npx playwright test tests/HomeWork/08_Orange_HRM.spec.ts --project=chromium
~~~

Each run generates a unique `qa_user_` username. Once the matching row is visible, the test attempts to delete that account in a `finally` block, even if sign-in fails. A second cleanup block searches the PIM employee list across pages, deletes the matching employee and checks that the row disappears. An interrupted run can leave records on the demo site.

## Run BrowserStack Demo checkout

The [checkout test](tests/HomeWork/05_BrowserStack.spec.ts) signs in with the demo site's built-in account, adds an iPhone 12 to the cart, submits shipping details, and checks that the iPhone 12 heading is visible.

~~~powershell
npx playwright test tests/HomeWork/05_BrowserStack.spec.ts --headed --project="Google Chrome" --project="Microsoft Edge"
Start-Process .\tta-report\index.html
~~~

Each run creates a timestamped TTA report. If you rerun the test, reopen `index.html` to see the latest result. A timestamped report open in another tab still shows the earlier run.

## Save and reuse a Wingify session

1. On first setup, copy the template with `Copy-Item util/.env-sample util/.env`. Keep an existing `util/.env` if already configured.
2. Set `VWO_USER` and `VWO_PASSWORD` in that local file for an authorized account. Check that the account ID in example 16 matches the dashboard you can access.
3. Run the helper, then run the spec from the same project root.

~~~powershell
npx tsx tests/07_Session_Storage/SessionStorage.ts
npx playwright test tests/07_Session_Storage/16_TestWingifyLogin.spec.ts --project="Microsoft Edge" --headed
~~~

`npx` may prompt to download `tsx` on first use. The helper loads `util/.env` with dotenv, signs in using headless Chromium, waits for the dashboard or home URL, and writes Playwright storage state to `user-session.json`. The spec loads that file into a fresh context and checks the dashboard URL. If redirected to login, regenerate the state before retrying. The helper is a separate step.

Keep credentials, session state, traces, screenshots, and videos private. They may contain account data. The [.gitignore](.gitignore) excludes these local outputs. Only the blank environment template belongs in Git.

## Reports and debugging

The configuration selects the list reporter automatically for `--list`. You can inspect test discovery without generating Allure results or replacing the latest TTA report.

Each normal test run uses [CustomReporter.ts](util/CustomReporter.ts) and `allure-playwright`. Screenshots, video, and tracing are enabled even for passing tests. A CLI flag such as `--reporter=list` replaces the configured reporters for that run.

| Output | What to open |
| --- | --- |
| `tta-report/index.html` | Latest TTA report with test results, steps, and attachments |
| `tta-report/history.html` | Previous runs, saved as `report_YYYYMMDD_HHMMSS.html` |
| `tta-report/screenshots/` | PNG captures, including five step screenshots in example 17 |
| `tta-report/videos/` | WebM recordings |
| `tta-report/traces/` | ZIP archives for Playwright Trace Viewer |
| `test-results/` | Raw Playwright outputs, normally cleared on the next run |
| `allure-results/` | Raw results for the Allure CLI |

The custom reporter creates all three attachment folders when it starts and copies available files into them. Keep the relative folder structure when moving a report. To review the most recent trace in PowerShell, run the following and open the printed local address if needed. Stop the server with Ctrl+C.

~~~powershell
$trace = Get-ChildItem .\tta-report\traces\*.zip | Sort-Object LastWriteTime -Descending | Select-Object -First 1
npx playwright show-trace "$($trace.FullName)" --host 127.0.0.1 --port 9337
~~~

To build and view Allure reports, install Java and set `JAVA_HOME` first.

~~~powershell
npx allure generate allure-results --clean -o allure-report
npx allure open allure-report
~~~

For Playwright's built-in HTML report, run a test with `--reporter=html`, then use `npx playwright show-report`. This is a separate report from TTA and Allure.

## Exercise guide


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
| `tests/05_Locator_Commands/11_Project_VWO.spec.ts` | Submit the VWO login form and log the notification text. |
| `tests/05_Locator_Commands/12_Project2_VWO_FreeTrial.spec.ts` | Use XPath and CSS to check invalid email feedback on Wingify. See the [XPath reference](tests/05_Locator_Commands/xpath_practice.png). |
| `tests/06_Playwright_Locators/13_PW_locators_Wingify.spec.ts` | Find login controls by role and inspect the form before submission. The error locator has no active assertion. |
| `tests/06_Playwright_Locators/14_PW_Locators_CURA.spec.ts` | Use labels and roles to log in and verify the appointment heading. |
| `tests/06_Playwright_Locators/15_PW_TTA_Cart.spec.ts` | Verify the exact locked-out user alert in TTACart. |
| `tests/07_Session_Storage/SessionStorage.ts` | Save authenticated browser state for reuse. |
| `tests/07_Session_Storage/16_TestWingifyLogin.spec.ts` | Load saved state and check the dashboard URL. |
| `tests/08_CustomReporter/17_TTACart_CustomReporter.ts` | Earlier reporting exercise with an explicit username step. Default test discovery skips this filename. |
| `tests/08_CustomReporter/17_TTACart_CustomReporter.spec.ts` | Attach a screenshot in each step's finally block, including on assertion failure. |
| `tests/09_Multiple_Element_Filters/18_ME.spec.ts` | Collect link text with `allInnerTexts()`, click Forgotten Password, and inspect link destinations. |
| `tests/09_Multiple_Element_Filters/19_ME_footer.spec.ts` | Count footer links and iterate over the locators returned by `all()`. |
| `tests/09_Multiple_Element_Filters/20_ME_fiter.spec.ts` | Narrow a link collection with `filter({ hasText })` for Forgotten Password and Order History. |
| `tests/10_WebTable/21_WebTable.spec.ts` | Count rows and columns, build dynamic XPath expressions, and read a country with `following-sibling::td`. |
| [`tests/10_WebTable/22_WT_PW_Filter.spec.ts`](tests/10_WebTable/22_WT_PW_Filter.spec.ts) | Filter customer rows by name and verify Helen Bennett's country with `toHaveText('UK')`. |
| [23_WT.spec.ts](tests/10_WebTable/23_WT.spec.ts) | Read and print table rows from AwesomeQA. |
| [24_WT_Checkbox.spec.ts](tests/10_WebTable/24_WT_Checkbox.spec.ts) | Click the checkbox in the Rohan.Mehta row and pause for inspection. |
| [25_WT_Pagination.spec.ts](tests/10_WebTable/25_WT_Pagination.spec.ts) | Page through employees and verify Luca Greco's email and country. |
| [26_WT_Pagination.spec.ts](tests/10_WebTable/26_WT_Pagination.spec.ts) | Reuse `findRowByName()` to locate a row and read cells by `data-col`. |
| [27_Drop_Down.spec.ts](tests/11_Web_Select_DropDown/27_Drop_Down.spec.ts) | Select Option 2 by label and verify the value is `2`. |
| [28_L1_DropDown.spec.ts](tests/11_Web_Select_DropDown/28_L1_DropDown.spec.ts) | Verify JavaScript and Mid-level (4-6 years) in the two dropdowns. |
| [28_L2_Dropdown.spec.ts](tests/11_Web_Select_DropDown/28_L2_Dropdown.spec.ts) | Verify Cypress, the Pytest and JUnit chips, and the asynchronous Delhi selection. |
| [29_Iframe.spec.ts](tests/12_iframe_Windows/29_Iframe.spec.ts) | Submit a vehicle registration inside an iframe and print the result. |
| [30_FrameSet.spec.ts](tests/12_iframe_Windows/30_FrameSet.spec.ts) | Read the main frame heading and list frame names and sources. |
| [31_Nested_iframe.spec.ts](tests/12_iframe_Windows/31_Nested_iframe.spec.ts) | Fill fields across three nested frames. |
| [32_Windows.spec.ts](tests/12_iframe_Windows/32_Windows.spec.ts) | Check the popup heading, close the popup and verify the parent heading. |
| [33_Simple_AlertJS.Alerts.spec.ts](tests/13_JS_Alerts/33_Simple_AlertJS.Alerts.spec.ts) | Accept the alert and verify `You successfully clicked an alert`. |
| [34_Confirmation_Alert_JS.spec.ts](tests/13_JS_Alerts/34_Confirmation_Alert_JS.spec.ts) | Accept the confirmation and verify `You clicked: Ok`. |
| [35_PromptAlertJs.spec.ts](tests/13_JS_Alerts/35_PromptAlertJs.spec.ts) | Enter `Prateek` in the prompt and verify `You entered: Prateek`. |
| `tests/HomeWork/01_Codegen.spec.ts` | Replay recorded TTACart login and header interactions. |
| `tests/HomeWork/02_Free_Trial.spec.ts` | Check the business-domain validation message. |
| `tests/HomeWork/03_Login.spec.ts` | Verify input values and submit the login form. A post-login assertion is still pending. |
| `tests/HomeWork/04_Katlon.spec.ts` | Verify the CURA appointment URL and heading after login. |
| `tests/HomeWork/05_BrowserStack.spec.ts` | [Run BrowserStack Demo checkout](#run-browserstack-demo-checkout) using exact text, label, and role locators. |
| [`tests/HomeWork/06_WebTable_1.spec.ts`](tests/HomeWork/06_WebTable_1.spec.ts) | Select the fifth employee's checkbox and verify it with `toBeChecked()`. |
| [`tests/HomeWork/07_WebTable_2.spec.ts`](tests/HomeWork/07_WebTable_2.spec.ts) | Navigate to page 2 with `getByTestId()` and read the role and email cells using `data-col` selectors. |
| [`tests/HomeWork/08_Orange_HRM.spec.ts`](tests/HomeWork/08_Orange_HRM.spec.ts) | [Run the OrangeHRM admin test](#run-the-orangehrm-admin-test) to practice autocomplete, row filtering, isolated sign-in, and account cleanup. |

Run standalone examples 02 and 03 directly with `npx tsx` followed by the file path. Example 08 defines a function without invoking it or registering a test. Use the `.spec.ts` version of example 17 for Playwright Test.

## Continuous integration

[GitHub Actions](.github/workflows/playwright.yml) runs on pushes and pull requests to `main` and `master`. It installs dependencies and browsers on Ubuntu and runs Playwright with one worker, two retries, and focused tests forbidden. The workflow currently uploads `playwright-report/` for 30 days. It does not prepare a Wingify session or upload the default TTA and Allure outputs.
