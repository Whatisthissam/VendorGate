import { until } from 'selenium-webdriver';
import { BASE_URL, DEFAULT_TIMEOUT_MS } from '../config/driver.js';

/**
 * Base Page Object providing shared navigation, wait, and interaction helpers.
 */
export class BasePage {
  constructor(driver, timeoutMs = DEFAULT_TIMEOUT_MS) {
    this.driver = driver;
    this.timeoutMs = timeoutMs;
  }

  async open(routePath = '/') {
    const targetUrl = routePath.startsWith('http')
      ? routePath
      : `${BASE_URL}${routePath}`;
    await this.driver.get(targetUrl);
  }

  async waitForVisible(locator, timeoutMs = this.timeoutMs) {
    const element = await this.driver.wait(until.elementLocated(locator), timeoutMs);
    await this.driver.wait(until.elementIsVisible(element), timeoutMs);
    return element;
  }

  async waitForUrlContains(fragment, timeoutMs = this.timeoutMs) {
    await this.driver.wait(until.urlContains(fragment), timeoutMs);
    return this.driver.getCurrentUrl();
  }

  async click(locator, timeoutMs = this.timeoutMs) {
    const element = await this.waitForVisible(locator, timeoutMs);
    await this.driver.wait(until.elementIsEnabled(element), timeoutMs);
    await element.click();
    return element;
  }

  async getText(locator, timeoutMs = this.timeoutMs) {
    const element = await this.waitForVisible(locator, timeoutMs);
    return (await element.getText()).trim();
  }

  async getTitle() {
    return this.driver.getTitle();
  }

  async getCurrentUrl() {
    return this.driver.getCurrentUrl();
  }
}
