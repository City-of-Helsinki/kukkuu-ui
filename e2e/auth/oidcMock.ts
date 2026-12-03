import type { Page } from '@playwright/test';

import {
  BrowserTestJWTConfig,
  browserTestUser,
  generateTestJwt,
  generateTokenEndpointResponse,
  generateUserInfoEndpointResponse,
  type OIDCOpenIdConfigurationResponseType,
  type OIDCUserProfileType,
} from '../jwt';

export type OidcMockOptions = {
  user?: OIDCUserProfileType;
  /** Redirect target if the app initiates an OIDC `/auth` navigation. */
  authRedirectUrl?: string;
  /**
   * Attach a signed `Authorization: Bearer <token>` header to live Kukkuu
   * GraphQL API requests (equivalent to TestCafe's
   * `KukkuuApiTestJwtBearerAuthorization`).
   */
  injectApiAuthHeader?: boolean;
  /**
   * Optional JWT secret override used exclusively by mocked-only tests.
   * Live tests omit this so `BROWSER_TESTS_JWT_SIGN_SECRET` is enforced.
   */
  signingSecret?: string;
};

/**
 * Intercept OIDC/Keycloak endpoints via `page.route()` so browser tests never
 * hit the external identity provider, and optionally attach the signed test JWT
 * `Authorization` header on Kukkuu API requests.
 *
 * Register this *before* any `mockKukkuuApi()` calls: Playwright evaluates
 * routes in LIFO order, so later GraphQL mocks run first and fall back here via
 * `route.fallback()` for any unmocked live operations.
 */
export async function installOidcMocks(
  page: Page,
  {
    user = browserTestUser,
    authRedirectUrl = '/fi/profile',
    injectApiAuthHeader = true,
    signingSecret,
  }: OidcMockOptions = {}
): Promise<void> {
  const authority = BrowserTestJWTConfig.oidcAuthority;
  const issuer = authority.replace(/\/$/, '');

  const oidcDiscovery: OIDCOpenIdConfigurationResponseType = {
    issuer,
    authorization_endpoint: `${authority}protocol/openid-connect/auth`,
    token_endpoint: `${authority}protocol/openid-connect/token`,
    userinfo_endpoint: `${authority}protocol/openid-connect/userinfo`,
    end_session_endpoint: `${authority}protocol/openid-connect/logout`,
    jwks_uri: `${authority}protocol/openid-connect/certs`,
  };

  await page.route(`${authority}**`, async (route) => {
    const url = route.request().url().split('?')[0];

    if (url === BrowserTestJWTConfig.oidcConfigurationEndpoint) {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(oidcDiscovery),
      });
      return;
    }

    if (
      url === oidcDiscovery.token_endpoint ||
      url === `${authority}api-tokens/`
    ) {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(
          generateTokenEndpointResponse(user, signingSecret)
        ),
      });
      return;
    }

    if (url === oidcDiscovery.userinfo_endpoint) {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(generateUserInfoEndpointResponse(user)),
      });
      return;
    }

    if (url === oidcDiscovery.authorization_endpoint) {
      await route.fulfill({
        status: 302,
        headers: { Location: authRedirectUrl },
      });
      return;
    }

    if (url === oidcDiscovery.end_session_endpoint) {
      const requestUrl = new URL(route.request().url());
      const postLogoutRedirect =
        requestUrl.searchParams.get('post_logout_redirect_uri') || '/';
      await route.fulfill({
        status: 302,
        headers: { Location: postLogoutRedirect },
      });
      return;
    }

    await route.fallback();
  });

  if (injectApiAuthHeader) {
    const { encodedToken } = generateTestJwt({
      user,
      prefix: 'Bearer',
      type: 'Bearer',
      signingSecret,
    });

    await page.route(
      BrowserTestJWTConfig.kukkuuApiGraphqlEndpoint,
      async (route) => {
        const headers = {
          ...route.request().headers(),
          authorization: encodedToken,
        };
        await route.continue({ headers });
      }
    );
  }
}
