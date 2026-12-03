import { expect, type Locator, type Page } from '@playwright/test';

import { dismissCookieConsent } from '../utils/cookieConsent';

export class ProfilePage {
  readonly page: Page;
  readonly heroHeading: Locator;
  readonly childrenSectionHeading: Locator;
  readonly addChildButton: Locator;
  readonly guardianSectionHeading: Locator;
  readonly guardianNameHeading: Locator;
  readonly editGuardianButton: Locator;
  readonly userDropdownButton: Locator;
  readonly signInButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heroHeading = page.getByRole('heading', { level: 1 });
    this.childrenSectionHeading = page.getByRole('heading', {
      level: 2,
      name: 'Kulttuurilapset ja tapahtumat',
    });
    this.addChildButton = page
      .getByRole('button', { name: /Rekisteröi uusi lapsi/i })
      .first();
    this.guardianSectionHeading = page.getByRole('heading', {
      level: 2,
      name: 'Lähiaikuinen',
    });
    this.guardianNameHeading = page
      .locator('section[aria-labelledby="guardian-heading"]')
      .getByRole('heading', { level: 3 });
    this.editGuardianButton = page.getByRole('button', {
      name: /Muokkaa tietoja: lähiaikuinen/i,
    });
    this.userDropdownButton = page.locator('#userDropdownButton');
    this.signInButton = page.locator('#signinButton');
  }

  childAccordionHeading(name: string | RegExp): Locator {
    return this.page
      .locator('section[aria-labelledby="children-section-heading"]')
      .getByRole('heading', { level: 3, name });
  }

  async goto(locale: 'fi' | 'sv' | 'en' = 'fi'): Promise<void> {
    await this.page.goto(`/${locale}/profile`);
    await dismissCookieConsent(this.page);
  }

  async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/fi\/profile/);
    await expect(this.userDropdownButton).toBeVisible();
    await expect(this.signInButton).toBeHidden();
    await expect(this.heroHeading).toBeVisible();
    await expect(this.childrenSectionHeading).toBeVisible();
    await expect(this.guardianSectionHeading).toBeVisible();
    await expect(this.editGuardianButton).toBeVisible();
  }
}
