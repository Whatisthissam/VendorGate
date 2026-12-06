import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createDriver } from '../config/driver.js';
import { LoginPage } from '../pages/LoginPage.js';

describe('VendorGate Baseline Selenium Smoke Suite', () => {
  let driver;
  let loginPage;

  before(async () => {
    driver = await createDriver();
    loginPage = new LoginPage(driver);
  });

  after(async () => {
    if (driver) {
      await driver.quit();
    }
  });

  it('loads the Login portal and renders core branding & registration link', async () => {
    await loginPage.open('/');
    await loginPage.waitForUrlContains('/login');

    const title = await loginPage.getTitle();
    const brandHeading = await loginPage.getBrandHeading();
    const sectionHeading = await loginPage.getPersonaSectionHeading();
    const registerVisible = await loginPage.isRegisterLinkVisible();

    assert.match(title, /VendorGate/i);
    assert.equal(brandHeading, 'VENDORGATE');
    assert.equal(sectionHeading, 'Select Demo User Persona');
    assert.equal(registerVisible, true);
  });

  it('authenticates Procurement Manager persona and navigates to Dashboard', async () => {
    await loginPage.visit();
    await loginPage.loginAsPersona('Pooja Verma');

    const currentUrl = await loginPage.getCurrentUrl();
    const navbarRoleText = await loginPage.getActiveNavbarText();

    assert.match(currentUrl, /\/dashboard$/);
    assert.match(navbarRoleText, /PROCUREMENT/);
  });
});
