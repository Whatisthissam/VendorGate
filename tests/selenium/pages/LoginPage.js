import { By } from 'selenium-webdriver';
import { BasePage } from './BasePage.js';

/**
 * Page Object Model for VendorGate LoginPage (/login).
 */
export class LoginPage extends BasePage {
  static locators = {
    brandHeading: By.css('h1'),
    personaSectionHeading: By.css('h2'),
    registerLink: By.css('a[href="/register"]'),
    personaButtonByName: (name) =>
      By.xpath(`//button[.//h3[contains(normalize-space(.), "${name}")]]`),
    navbarRoleBadge: By.xpath('//header//button[.//span[normalize-space(.)]]'),
  };

  async visit() {
    await this.open('/login');
    await this.waitForVisible(LoginPage.locators.brandHeading);
  }

  async getBrandHeading() {
    return this.getText(LoginPage.locators.brandHeading);
  }

  async getPersonaSectionHeading() {
    return this.getText(LoginPage.locators.personaSectionHeading);
  }

  async isRegisterLinkVisible() {
    const link = await this.waitForVisible(LoginPage.locators.registerLink);
    return link.isDisplayed();
  }

  async loginAsPersona(personaName) {
    await this.click(LoginPage.locators.personaButtonByName(personaName));
    await this.waitForUrlContains('/dashboard');
  }

  async getActiveNavbarText() {
    return this.getText(LoginPage.locators.navbarRoleBadge);
  }
}
