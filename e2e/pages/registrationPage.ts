import type { Page } from '@playwright/test';

import { EXISTING_PROJECT_YEAR } from '../constants';

export class RegistrationPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  get preliminarySection() {
    return this.page.locator('#register');
  }

  get birthYearInput() {
    return this.page.locator('#child\\.birthyear');
  }

  get homeCityInput() {
    return this.page.locator('#child\\.homeCity');
  }

  get verifyInformationCheckbox() {
    return this.page.locator('#verifyInformation');
  }

  get preliminarySubmitButton() {
    return this.preliminarySection.locator('button[type="submit"]');
  }

  get registrationForm() {
    return this.page.locator('#registrationForm');
  }

  get childNameInput() {
    return this.page.getByLabel(/Lapsen nimi/i);
  }

  get childPostalCodeInput() {
    return this.page.getByLabel(/Postinumero/i);
  }

  get relationshipDropdown() {
    return this.page.getByRole('combobox', {
      name: /Ilmoittajan suhde lapseen/i,
    });
  }

  get guardianPhoneNumberInput() {
    return this.page.getByLabel(/Puhelinnumero/i);
  }

  get languagesSpokenAtHomeCombobox() {
    return this.page.locator('#languagesSpokenAtHome-main-button');
  }

  get agreeCheckbox() {
    return this.page.locator('#agree');
  }

  get registrationSubmitButton() {
    return this.registrationForm.locator('button[type="submit"]');
  }

  get goToProfileButton() {
    return this.page.getByRole('button', { name: 'Oma kummilapsiprofiili' });
  }

  /**
   * Complete first-time guardian registration if navigating to `/fi/profile`
   * redirected an unregistered test user to `/fi/home#register`.
   *
   * When the test user already has a profile in the target backend database,
   * the profile sections become visible immediately and this returns as a no-op.
   */
  async ensureGuardianRegistered(): Promise<void> {
    const profileHeading = this.page.getByRole('heading', {
      level: 2,
      name: 'Kulttuurilapset ja tapahtumat',
    });

    await Promise.race([
      profileHeading.waitFor({ state: 'visible', timeout: 15_000 }),
      this.preliminarySection.waitFor({ state: 'visible', timeout: 15_000 }),
    ]);

    if (await profileHeading.isVisible()) {
      return;
    }

    await this.birthYearInput.fill(String(EXISTING_PROJECT_YEAR));
    await this.homeCityInput.fill('Helsinki');
    await this.verifyInformationCheckbox.check();
    await this.preliminarySubmitButton.click();

    await this.registrationForm.waitFor({ state: 'visible' });

    await this.childNameInput.fill('Hertta Citron');
    await this.childPostalCodeInput.fill('00100');

    await this.relationshipDropdown.click();
    await this.page.getByRole('option', { name: 'Vanhempi' }).first().click();

    await this.guardianPhoneNumberInput.fill('0400000000');

    await this.languagesSpokenAtHomeCombobox.click();
    await this.page.getByRole('option', { name: 'suomi' }).first().click();
    // Close multiselect dropdown before clicking agree checkbox
    await this.languagesSpokenAtHomeCombobox.click();

    await this.agreeCheckbox.check();
    await this.registrationSubmitButton.click();

    await this.goToProfileButton.waitFor({ state: 'visible' });
    await this.goToProfileButton.click();
  }
}
