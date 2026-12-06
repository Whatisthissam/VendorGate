# VendorGate Selenium WebDriver Suite (Node.js)

Isolated UI end-to-end test suite using `selenium-webdriver` and the Page Object Model (POM).

## Structure
- `config/driver.js` — Chrome WebDriver factory (`HEADLESS=false` to run with visible browser).
- `pages/BasePage.js` — Shared wait, navigation, and click/text helpers.
- `pages/LoginPage.js` — Page Object for `/login` persona selection and navigation.
- `specs/baseline.test.js` — Baseline smoke tests using Node's built-in `node:test` runner.

## Prerequisites
Ensure both VendorGate servers are running:
- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5001`

## Commands
```bash
cd tests/selenium
npm install
npm test             # Headless Chrome
npm run test:headed  # Visible Chrome browser
```
