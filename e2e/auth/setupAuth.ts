import type { Page } from '@playwright/test';

import { browserTestUser, type OIDCUserProfileType } from '../jwt';
import { installOidcMocks, type OidcMockOptions } from './oidcMock';
import { seedAuthStorage } from './seedStorage';

/**
 * Fallback 256-bit secret used ONLY by mocked-only tests (`setupMockedAuth`)
 * when `BROWSER_TESTS_JWT_SIGN_SECRET` is not set in the local environment.
 * Live tests call `setupAuth()` which strictly requires the real shared secret.
 */
const MOCKED_ONLY_JWT_SECRET = 'mocked-e2e-only-not-for-live-api-32b';

export type SetupAuthOptions = OidcMockOptions & {
  user?: OIDCUserProfileType;
};

/**
 * Configure Playwright authentication for live Kukkuu API tests:
 * 1. Mocks OIDC/Keycloak endpoints and attaches the signed Bearer test JWT.
 * 2. Seeds `sessionStorage` with HDS LoginProvider OIDC user & API tokens.
 *
 * Strictly requires `BROWSER_TESTS_JWT_SIGN_SECRET` to be configured.
 */
export async function setupAuth(
  page: Page,
  options: SetupAuthOptions = {}
): Promise<void> {
  const user = options.user ?? browserTestUser;
  await installOidcMocks(page, { ...options, user });
  await seedAuthStorage(page, { user, signingSecret: options.signingSecret });
}

/**
 * Configure Playwright authentication for mocked-API tests (`@mocked`).
 * Disables live API header injection (since GraphQL responses are mocked) and
 * allows running locally even without `BROWSER_TESTS_JWT_SIGN_SECRET`.
 */
export async function setupMockedAuth(
  page: Page,
  options: Omit<SetupAuthOptions, 'injectApiAuthHeader'> = {}
): Promise<void> {
  const signingSecret =
    options.signingSecret ??
    (process.env.BROWSER_TESTS_JWT_SIGN_SECRET || MOCKED_ONLY_JWT_SECRET);

  await setupAuth(page, {
    ...options,
    injectApiAuthHeader: false,
    signingSecret,
  });
}
