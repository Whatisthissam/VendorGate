import { Builder } from 'selenium-webdriver';
import chrome from 'selenium-webdriver/chrome.js';

export const BASE_URL = process.env.BASE_URL || 'http://localhost:5173';
export const DEFAULT_TIMEOUT_MS = Number(process.env.SELENIUM_TIMEOUT_MS || 10000);

/**
 * Builds and configures a Chrome WebDriver instance.
 * Runs headless by default; pass HEADLESS=false to observe the browser UI.
 */
export async function createDriver() {
  const isHeadless = process.env.HEADLESS !== 'false';
  const options = new chrome.Options();

  if (isHeadless) {
    options.addArguments('--headless=new');
  }

  options.addArguments(
    '--no-sandbox',
    '--disable-dev-shm-usage',
    '--window-size=1440,900'
  );

  const driver = await new Builder()
    .forBrowser('chrome')
    .setChromeOptions(options)
    .build();

  await driver.manage().setTimeouts({
    implicit: 2000,
    pageLoad: 15000,
    script: 10000,
  });

  return driver;
}
