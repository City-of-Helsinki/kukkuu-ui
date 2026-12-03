import { generateTestJwt, getEpochTimeframeForTestJWt } from './jwt';
import type {
  OIDCTokenEndpointAccessResponseType,
  OIDCTokenEndpointRefreshResponseType,
  OIDCUserDataType,
  OIDCUserInfoResponseType,
  OIDCUserProfileType,
} from './types';

/**
 * Generate the OIDC User data
 * that is stored in sessionStorage under key
 * `oidc.user:${oidcAuthority}:${oidcClientId}`
 * (use `HdsLoginProviderStorage.getUserStoreKey()` to retrieve the storage key).
 * @param user user information
 * @param signingSecret optional secret override (mocked-only tests)
 * @returns sessionStorage value for OIDC user manager
 */
export function generateOIDCUserData(
  user: OIDCUserProfileType,
  signingSecret?: string
): OIDCUserDataType {
  const authTime = new Date();
  const [, expires_at] = getEpochTimeframeForTestJWt(authTime);
  const { encodedToken: access_token } = generateTestJwt({
    user,
    type: 'Bearer',
    authTime,
    signingSecret,
  });
  const { encodedToken: id_token, payload: profile } = generateTestJwt({
    user,
    type: 'ID',
    authTime,
    signingSecret,
  });

  return {
    access_token,
    expires_at,
    id_token,
    profile,
    scope: 'openid profile email',
    session_state: 'session_state should be mocked out',
    token_type: 'Bearer',
  };
}

/**
 * Generate API tokens that are stored in sessionStorage for HDS LoginProvider.
 * @param userManager generated OIDC user data
 * @param signingSecret optional secret override (mocked-only tests)
 * @returns tokens that can be used to populate sessionStorage API token fields
 */
export function generateApiTokens(
  userManager: OIDCUserDataType,
  signingSecret?: string
) {
  const { encodedToken: apiToken } = generateTestJwt({
    user: userManager.profile,
    type: 'Bearer',
    signingSecret,
  });
  const apiTokenUserReferenceToken = userManager.access_token;
  return { apiToken, apiTokenUserReferenceToken };
}

/**
 * Generate a response for authorization service's token endpoint.
 * @param user user information
 * @param signingSecret optional secret override (mocked-only tests)
 * @returns json object of access and refresh tokens with their expiration info
 */
export function generateTokenEndpointResponse(
  user: OIDCUserProfileType,
  signingSecret?: string
): OIDCTokenEndpointAccessResponseType | OIDCTokenEndpointRefreshResponseType {
  const { encodedToken: access_token, payload: accessTokenPayload } =
    generateTestJwt({
      user,
      type: 'Bearer',
      signingSecret,
    });

  const { encodedToken: refresh_token, payload: refreshTokenPayload } =
    generateTestJwt({
      user,
      type: 'Refresh',
      signingSecret,
    });

  return {
    upgraded: false,
    access_token,
    expires_in:
      accessTokenPayload.exp - Math.round(new Date().getTime() / 1000),
    refresh_expires_in:
      refreshTokenPayload.exp - Math.round(new Date().getTime() / 1000),
    refresh_token,
    token_type: 'Bearer',
    'not-before-policy': 0,
  };
}

/**
 * Generate a response for authorization service's user info endpoint.
 * @param user user information
 * @returns response object for user info endpoint request
 */
export function generateUserInfoEndpointResponse(
  user: OIDCUserProfileType
): OIDCUserInfoResponseType {
  return {
    ...user,
  };
}
