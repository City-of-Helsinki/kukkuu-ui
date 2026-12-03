import { randomUUID } from 'node:crypto';

import jwt from 'jsonwebtoken';

import BrowserTestJWTConfig from './config';
import type { OIDCUserProfileType } from './types';

const jwtExpirationTimeInSeconds = 1800; // half an hour

/**
 * Backdate `iat` by this many seconds to absorb clock skew between the
 * machine signing the test JWT and the Kukkuu API server verifying it.
 * Without this, a server clock that lags slightly behind the signing
 * machine's clock intermittently rejects the token as "not yet valid".
 */
const clockSkewLeewayInSeconds = 30;

/**
 * Get epoch timeframe (from-to) for JWT's timestamp fields.
 * @returns a list of 2 unix timestamps (epochs);
 *  the 1st value is the issued at time and 2nd is expiration time.
 */
export function getEpochTimeframeForTestJWt(
  authTime = new Date()
): [number, number] {
  const issuedAt =
    Math.round(authTime.getTime() / 1000) - clockSkewLeewayInSeconds;
  const expiresAt = issuedAt + jwtExpirationTimeInSeconds;
  return [issuedAt, expiresAt];
}

/**
 * Generate a JWT that can be used with browser testing.
 *
 * WARNING: Be careful and try not to leak the JWT signing key!
 * Sign the JWT in Node/Playwright test runner and never share the secret to the browser.
 *
 * @returns JWT with current timestamps and user information
 */
export function generateTestJwt({
  user,
  prefix,
  issuer = BrowserTestJWTConfig.jwtIssuer,
  audience = BrowserTestJWTConfig.oidcApiClientId,
  type = 'Bearer',
  authTime = new Date(),
  signingSecret,
}: {
  user: OIDCUserProfileType;
  prefix?: string;
  issuer?: string;
  audience?: string;
  authTime?: Date;
  type?: 'Bearer' | 'ID' | 'Refresh';
  /**
   * Optional override used exclusively by mocked-only tests when running locally
   * without a backend shared secret. Live tests must omit this so the required
   * `BROWSER_TESTS_JWT_SIGN_SECRET` environment variable is enforced.
   */
  signingSecret?: string;
}) {
  const secret = signingSecret ?? BrowserTestJWTConfig.jwtSigningSecret;
  if (!secret) {
    throw new Error(
      'A shared secret to sign the test JWT is not configured. ' +
        'Set BROWSER_TESTS_JWT_SIGN_SECRET with a 256-bit key as an environment variable. ' +
        'WARNING: Be careful and try not to leak the JWT signing key!'
    );
  }
  const [issuedAt, expiresAt] = getEpochTimeframeForTestJWt(authTime);
  const payload = {
    iat: issuedAt,
    auth_time: type === 'Refresh' ? undefined : issuedAt,
    exp: expiresAt,
    jti: randomUUID(),
    iss: issuer,
    aud: audience,
    sub: user.sub,
    typ: type,
    authorization: { permissions: [{ scopes: ['access'] }] },
    scope: 'profile email',
    email_verified: false,
    azp: 'kukkuu-ui',
    amr: ['helsinki_tunnus'],
    name: `${user.given_name} ${user.family_name}`,
    preferred_username: user.preferred_username,
    given_name: user.given_name,
    family_name: user.family_name,
    email: user.email,
    loa: 'low',
  };
  const token = jwt.sign(payload, secret, {
    algorithm: BrowserTestJWTConfig.jwtSignAlgorithm,
  });
  return { encodedToken: prefix ? `${prefix} ${token}` : token, payload };
}
