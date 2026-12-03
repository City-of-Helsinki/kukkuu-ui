import type { Page } from '@playwright/test';

import {
  BrowserTestJWTConfig,
  HdsLoginProviderStorage,
  browserTestUser,
  generateApiTokens,
  generateOIDCUserData,
  type OIDCUserProfileType,
} from '../jwt';

const SEED_GUARD_KEY = '__e2e_auth_seeded__';

export type SeedAuthStorageOptions = {
  user?: OIDCUserProfileType;
  /**
   * Optional JWT secret override used exclusively by mocked-only tests.
   * Live tests omit this so `BROWSER_TESTS_JWT_SIGN_SECRET` is enforced.
   */
  signingSecret?: string;
};

/**
 * Seed `window.sessionStorage` before the application boots so `hds-react`'s
 * `LoginProvider` and Apollo Client's `authLink` initialize in an authenticated
 * state without redirecting through Keycloak.
 *
 * Uses `page.addInitScript()` because Playwright's `storageState` does not
 * persist `sessionStorage`. Guarded by a per-tab flag so explicit logout flows
 * can clear `sessionStorage` without being re-seeded on reload.
 */
export async function seedAuthStorage(
  page: Page,
  { user = browserTestUser, signingSecret }: SeedAuthStorageOptions = {}
): Promise<{ apiToken: string }> {
  const oidcUserData = generateOIDCUserData(user, signingSecret);
  const { apiToken, apiTokenUserReferenceToken } = generateApiTokens(
    oidcUserData,
    signingSecret
  );

  const userStoreKey = HdsLoginProviderStorage.getUserStoreKey();
  const apiTokenStorageKey = HdsLoginProviderStorage.apiTokenStorageKey;
  const apiTokenUserReferenceKey =
    HdsLoginProviderStorage.apiTokenUserReferenceKey;

  const audiences = BrowserTestJWTConfig.oidcAudiences;
  const apiTokensRecord: Record<string, string> = {};
  for (const audience of audiences) {
    apiTokensRecord[audience] =
      audience === BrowserTestJWTConfig.oidcApiClientId
        ? apiToken
        : 'mocked-non-kukkuu-audience-token';
  }
  apiTokensRecord[BrowserTestJWTConfig.oidcApiClientId] = apiToken;

  await page.addInitScript(
    ({
      guardKey,
      userKey,
      refKey,
      tokensKey,
      userDataJson,
      userRef,
      tokensJson,
    }) => {
      if (globalThis.window.sessionStorage.getItem(guardKey)) {
        return;
      }
      globalThis.window.sessionStorage.setItem(userKey, userDataJson);
      globalThis.window.sessionStorage.setItem(refKey, userRef);
      globalThis.window.sessionStorage.setItem(tokensKey, tokensJson);
      globalThis.window.sessionStorage.setItem(guardKey, '1');
    },
    {
      guardKey: SEED_GUARD_KEY,
      userKey: userStoreKey,
      refKey: apiTokenUserReferenceKey,
      tokensKey: apiTokenStorageKey,
      userDataJson: JSON.stringify(oidcUserData),
      userRef: apiTokenUserReferenceToken,
      tokensJson: JSON.stringify(apiTokensRecord),
    }
  );

  return { apiToken };
}
