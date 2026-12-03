import { test as base, expect, type Page } from '@playwright/test';

import { setupAuth, setupMockedAuth } from '../auth';
import { ProfilePage } from '../pages/profilePage';
import { RegistrationPage } from '../pages/registrationPage';

export type E2EFixtures = {
  /**
   * Page authenticated against a live Kukkuu API using the HS256 shared test
   * JWT (`BROWSER_TESTS_JWT_SIGN_SECRET` required) with OIDC endpoints mocked.
   */
  authenticatedPage: Page;
  /**
   * Page authenticated for mocked-API tests (`@mocked`). Mocks OIDC endpoints
   * and seeds `sessionStorage` without requiring a live backend secret.
   */
  mockedAuthPage: Page;
  /** ProfilePage helper bound to `page`. */
  profilePage: ProfilePage;
  /** RegistrationPage helper bound to `page`. */
  registrationPage: RegistrationPage;
};

export const test = base.extend<E2EFixtures>({
  authenticatedPage: async ({ page }, use) => {
    await setupAuth(page);
    await use(page);
  },
  mockedAuthPage: async ({ page }, use) => {
    await setupMockedAuth(page);
    await use(page);
  },
  profilePage: async ({ page }, use) => {
    await use(new ProfilePage(page));
  },
  registrationPage: async ({ page }, use) => {
    await use(new RegistrationPage(page));
  },
});

export { expect };
