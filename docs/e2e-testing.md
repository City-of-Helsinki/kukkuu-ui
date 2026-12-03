<!-- START doctoc generated TOC please keep comment here to allow auto update -->
<!-- DON'T EDIT THIS SECTION, INSTEAD RE-RUN doctoc TO UPDATE -->

- [End-to-End (E2E) Browser Testing with Playwright](#end-to-end-e2e-browser-testing-with-playwright)
  - [Architecture & Directory Layout](#architecture--directory-layout)
    - [Request & Authentication Flow](#request--authentication-flow)
  - [Shared JWT Authentication in Playwright](#shared-jwt-authentication-in-playwright)
    - [How the JWT Library (`e2e/jwt/`) Works](#how-the-jwt-library-e2ejwt-works)
    - [Seeding `sessionStorage` with `page.addInitScript()`](#seeding-sessionstorage-with-pageaddinitscript)
    - [Intercepting OIDC Endpoints (`e2e/auth/oidcMock.ts`)](#intercepting-oidc-endpoints-e2eauthoidcmockts)
    - [`setupAuth` vs `setupMockedAuth`](#setupauth-vs-setupmockedauth)
  - [Hybrid Testing Strategy (`@live` vs `@mocked`)](#hybrid-testing-strategy-live-vs-mocked)
    - [Route Composition with `route.fallback()`](#route-composition-with-routefallback)
  - [Network Mocking Guide (`e2e/mocks/`)](#network-mocking-guide-e2emocks)
    - [Adding a New Kukkuu API Domain Mock](#adding-a-new-kukkuu-api-domain-mock)
    - [Mocking a Dynamic CMS Page (e.g. _Ajankohtaista_)](#mocking-a-dynamic-cms-page-eg-ajankohtaista)
  - [HDS 6.0.7 Cookie Consent Handling](#hds-607-cookie-consent-handling)
  - [Local & CI Configuration](#local--ci-configuration)
    - [Environment Variables](#environment-variables)
    - [Available Commands](#available-commands)
    - [CI Pipeline Integration (`kukkuu-pipelines`)](#ci-pipeline-integration-kukkuu-pipelines)
  - [Writing New Tests & Troubleshooting](#writing-new-tests--troubleshooting)
    - [Conventions](#conventions)
    - [Troubleshooting](#troubleshooting)

<!-- END doctoc generated TOC please keep comment here to allow auto update -->

# End-to-End (E2E) Browser Testing with Playwright

This document describes the Playwright browser testing architecture in `kukkuu-ui`, including symmetrically signed shared-JWT authentication, `hds-react` 6 `sessionStorage` seeding, OIDC network interception, the domain-organized GraphQL/CMS mocking layer, cookie consent handling, and local/CI execution.

## Architecture & Directory Layout

The E2E suite lives under `e2e/` and mirrors the conventions established in `City-of-Helsinki/kukkuu-admin`:

```text
playwright.config.ts                # Playwright runner configuration (aligned with kukkuu-admin & CI)
tsconfig.e2e.json                   # Strict TypeScript configuration for e2e/ and playwright.config.ts
e2e/
├── constants.ts                    # Shared domain constants (e.g. EXISTING_PROJECT_YEAR = 2020)
├── auth/                           # Playwright authentication helpers
│   ├── index.ts
│   ├── oidcMock.ts                 # page.route() interceptor for OIDC/Keycloak + API Bearer header
│   ├── seedStorage.ts              # page.addInitScript() seeding sessionStorage for hds-react 6
│   └── setupAuth.ts                # Composes oidcMock + seedStorage (setupAuth & setupMockedAuth)
├── fixtures/
│   └── test.ts                     # Custom Playwright test fixtures & expect re-export
├── jwt/                            # Shared HS256 JWT library (framework-agnostic)
│   ├── config.ts                   # Reads VITE_* and BROWSER_TESTS_* env vars
│   ├── index.ts
│   ├── jwt.ts                      # HS256 JWT signing with 30s clock-skew leeway
│   ├── oidc.ts                     # Builds OIDC user data, API tokens, /token & /userinfo payloads
│   ├── storage.ts                  # hds-react LoginProvider storage key definitions
│   ├── types.ts                    # OIDC & JWT payload types
│   └── users.ts                    # Default browserTestUser profile
├── mocks/                          # Domain-organized network mocks (GraphQL API & Headless CMS)
│   ├── README.md                   # Quick reference colocated with mock files
│   ├── index.ts                    # Barrel exports
│   ├── graphql/
│   │   └── mockGraphQL.ts          # Generic operationName router with route.fallback() composition
│   ├── api/                        # Kukkuu GraphQL API mocks (one file per feature domain)
│   │   ├── index.ts                # mockKukkuuApi(page, handlers)
│   │   └── profile.ts              # profileQuery & childByIdQuery factories
│   └── cms/                        # WordPress Headless CMS mocks
│       ├── index.ts                # mockCmsApi(page, handlers) + createDefaultCmsMocks()
│       ├── navigation.ts           # languages, menu, notification
│       └── pages.ts                # page, pageByTemplate
├── pages/                          # Page Object Models aligned with the Hekla UI
│   ├── profilePage.ts
│   └── registrationPage.ts
├── tests/                          # Playwright test specs (*.spec.ts)
│   ├── profile.live.spec.ts        # @live — real Kukkuu API + HS256 JWT verification
│   └── profile.mocked.spec.ts      # @mocked — deterministic Kukkuu API + CMS mocks
└── utils/
    └── cookieConsent.ts            # HDS 6.0.7 Shadow DOM cookie banner dismissal helper
```

### Request & Authentication Flow

```mermaid
flowchart TD
    PW["Playwright Test Runner<br/>(playwright.config.ts)"]
    FIX["Custom Fixtures<br/>(e2e/fixtures/test.ts)"]
    JWT["Shared JWT Library<br/>(e2e/jwt/*)"]
    SEED["e2e/auth/seedStorage.ts<br/>page.addInitScript → sessionStorage"]
    OIDC["e2e/auth/oidcMock.ts<br/>page.route → OIDC endpoints + API Bearer header"]
    API_MOCK["e2e/mocks/api/*<br/>mockKukkuuApi (LIFO priority)"]
    CMS_MOCK["e2e/mocks/cms/*<br/>mockCmsApi (WordPress GraphQL)"]
    APP["kukkuu-ui App<br/>(hds-react 6 LoginProvider + Apollo Client)"]
    LIVE["Live Kukkuu API<br/>(verifies HS256 JWT)"]

    PW --> FIX
    FIX --> SEED
    FIX --> OIDC
    JWT --> SEED
    JWT --> OIDC
    SEED -->|"Before app boot:<br/>oidc.user:* & hds_login_api_token_*"| APP
    OIDC -->|"Intercepts /.well-known, /token, /userinfo, /auth, /logout"| APP
    APP --> API_MOCK
    API_MOCK -->|"Mocked operation → 200 JSON"| APP
    API_MOCK -->|"Unhandled operation → route.fallback()"| OIDC
    OIDC -->|"Attaches Bearer HS256 JWT"| LIVE
    APP --> CMS_MOCK
```

---

## Shared JWT Authentication in Playwright

Helsinki-Profile Keycloak does not offer a test login bypass suitable for automated CI browser tests. Instead, the Kukkuu API supports verifying **symmetrically signed (`HS256`) test JWTs** created by the test runner using a shared 256-bit secret (`BROWSER_TESTS_JWT_SIGN_SECRET`).

### How the JWT Library (`e2e/jwt/`) Works

- **`config.ts`**: Centralizes env var access (`VITE_OIDC_AUTHORITY`, `VITE_OIDC_CLIENT_ID`, `VITE_OIDC_KUKKUU_API_CLIENT_ID`, `VITE_OIDC_AUDIENCES`, `VITE_API_URI`, `VITE_CMS_URI`, `BROWSER_TESTS_JWT_SIGN_SECRET`, `BROWSER_TESTS_JWT_ISSUER`). Normalizes `oidcAuthority` with a trailing slash to match `AppConfig.oidcAuthority`.
- **`jwt.ts`**: Signs tokens in Node.js (never in the browser) using `jsonwebtoken` with `HS256`.
  - Sets `iss` to `BROWSER_TESTS_JWT_ISSUER` (defaults to `https://kukkuu-ui.test.hel.ninja`) and `aud` to `VITE_OIDC_KUKKUU_API_CLIENT_ID`.
  - Backdates `iat` by `30` seconds (`clockSkewLeewayInSeconds`) to absorb minor clock drift between the runner and backend, and sets a 30-minute lifetime (`1800`s).
  - Reads `BROWSER_TESTS_JWT_SIGN_SECRET` lazily inside `generateTestJwt()` so importing `e2e/jwt` never fails before `dotenv` initializes.
- **`oidc.ts`**: Shapes signed tokens into the exact structures expected by `oidc-client-ts` and `hds-react` (`generateOIDCUserData`, `generateApiTokens`, `generateTokenEndpointResponse`, `generateUserInfoEndpointResponse`).
- **`storage.ts`**: Defines the exact `hds-react` 6 storage keys:
  - `oidc.user:${oidcAuthority}:${oidcClientId}`
  - `hds_login_api_token_storage_key`
  - `hds_login_api_token_user_reference`
- **`users.ts`**: Defines the default `browserTestUser` (`sub: '7645e083-11d8-4eb6-a804-f4d4363db897'`).

> **Security Warning:** Never expose `BROWSER_TESTS_JWT_SIGN_SECRET` to browser code (`addInitScript` only receives already-signed tokens), and never commit `.env.test.local`.

### Seeding `sessionStorage` with `page.addInitScript()`

Unlike `kukkuu-admin` (which uses `localStorage`), `kukkuu-ui` uses `hds-react` 6's default **`window.sessionStorage`** for both `oidc-client-ts` and `apiTokensClient`. Playwright's built-in `storageState` only persists cookies and `localStorage` — it does **not** persist `sessionStorage`.

`e2e/auth/seedStorage.ts` solves this via `page.addInitScript()`, which runs synchronously before any application script executes:

1. Seeds `oidc.user:<authority>:<clientId>` with the generated `OIDCUserDataType`.
2. Seeds `hds_login_api_token_user_reference` with `oidcUserData.access_token` (`hds-react` validates that this matches the active OIDC user's access token; otherwise it wipes stored API tokens).
3. Seeds `hds_login_api_token_storage_key` with a JSON map covering all configured `VITE_OIDC_AUDIENCES`, mapping `VITE_OIDC_KUKKUU_API_CLIENT_ID` to the signed API token.
4. Guards seeding with a per-tab `sessionStorage` flag (`__e2e_auth_seeded__`) so future logout tests can clear `sessionStorage` without `addInitScript` silently re-authenticating on reload.

### Intercepting OIDC Endpoints (`e2e/auth/oidcMock.ts`)

`installOidcMocks(page)` intercepts all requests under `VITE_OIDC_AUTHORITY` via `page.route()`:

- `/.well-known/openid-configuration` — returns a synthetic OIDC discovery document constructed from `oidcAuthority` (eliminating any dependency on live `tunnistus.test.hel.ninja` availability).
- `/protocol/openid-connect/token` and `/api-tokens/` — returns `generateTokenEndpointResponse(user)` (supports both Keycloak and Tunnistamo configs).
- `/protocol/openid-connect/userinfo` — returns `generateUserInfoEndpointResponse(user)` so `hds-react`'s `SessionPoller` never triggers the "Istuntosi on vanhentunut" modal.
- `/protocol/openid-connect/auth` and `/protocol/openid-connect/logout` — respond with `302` redirects.
- For live-API tests (`injectApiAuthHeader: true`), also attaches `Authorization: Bearer <token>` on requests to `VITE_API_URI`.

### `setupAuth` vs `setupMockedAuth`

- **`setupAuth(page)`** (used by the `authenticatedPage` fixture in `@live` tests): Strictly requires `BROWSER_TESTS_JWT_SIGN_SECRET` and injects the Bearer header on live Kukkuu API calls.
- **`setupMockedAuth(page)`** (used by the `mockedAuthPage` fixture in `@mocked` tests): Disables live API header injection and falls back to an internal mock-only signing secret if `BROWSER_TESTS_JWT_SIGN_SECRET` is not set locally, letting developers run `@mocked` tests without backend credentials.

---

## Hybrid Testing Strategy (`@live` vs `@mocked`)

The suite supports two complementary test modes tagged directly in test titles:

| Mode                 | Tag       | Fixture             | Backend Dependency                              | When to Use                                                                                                                                                                 |
| -------------------- | --------- | ------------------- | ----------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Live API**         | `@live`   | `authenticatedPage` | Requires running Kukkuu API + shared JWT secret | Verifying real JWT verification, registration, guardian/child mutations, and CI deployment smoke tests.                                                                     |
| **Mocked API + CMS** | `@mocked` | `mockedAuthPage`    | None (only `kukkuu-ui` dev/preview server)      | Deterministic UI flows that would otherwise require complex backend fixtures (search filters, 1+1 vs family vs external events, full/ended occurrences, dynamic CMS pages). |

### Route Composition with `route.fallback()`

Playwright evaluates `page.route()` handlers in **LIFO (reverse registration) order**:

1. `setupAuth()` / `setupMockedAuth()` registers OIDC (and optional live API header) routes first.
2. A test can call `mockKukkuuApi(page, handlers)` afterwards to intercept specific GraphQL operations.
3. Any operation **not** listed in `handlers` calls `route.fallback()`, passing control cleanly down the chain to earlier mocks or the live backend.

---

## Network Mocking Guide (`e2e/mocks/`)

Mocks are organized by service and feature domain under `e2e/mocks/`:

- **`e2e/mocks/graphql/mockGraphQL.ts`**: Generic operation router that parses `operationName` (or extracts it from `query`) and supports static responses or dynamic `(variables, request) => response` handlers.
- **`e2e/mocks/api/`**: Kukkuu GraphQL API mocks (`mockKukkuuApi(page, handlers)`), grouped by domain (`profile.ts`, and future `events.ts`, `enrolment.ts`, etc.).
- **`e2e/mocks/cms/`**: WordPress Headless CMS mocks (`mockCmsApi(page, handlers)`), split into `navigation.ts` (`languages`, `menu`, `notification`) and `pages.ts` (`page`, `pageByTemplate`).

### Adding a New Kukkuu API Domain Mock

1. Find the exact GraphQL `operationName` in `src/domain/<feature>/queries/*.ts` or `mutations/*.ts` (note that Kukkuu operations are often camelCase, e.g. `profileQuery`, `childByIdQuery`).
2. Create `e2e/mocks/api/<domain>.ts` with factory helpers that include `__typename` fields for Apollo Client cache normalization:

```ts
// e2e/mocks/api/events.ts
import type { GraphQLHandlerMap } from '../graphql/mockGraphQL';

export function createEventsSearchMocks(): GraphQLHandlerMap {
  return {
    eventsSearchQuery: {
      data: {
        events: {
          count: 1,
          edges: [
            {
              node: {
                id: 'RXZlbnROb2RlOjE=',
                name: 'Satutuokio',
                __typename: 'EventNode',
              },
              __typename: 'EventNodeEdge',
            },
          ],
          __typename: 'EventNodeConnection',
        },
      },
    },
  };
}
```

3. Re-export the factory from `e2e/mocks/api/index.ts` and `e2e/mocks/index.ts`.

### Mocking a Dynamic CMS Page (e.g. _Ajankohtaista_)

```ts
await mockCmsApi(
  mockedAuthPage,
  createDefaultCmsMocks({
    slug: 'ajankohtaista',
    title: 'Ajankohtaista',
    uri: '/pages/ajankohtaista/',
    content: '<p>Ajankohtainen tiedote kummilapsiperheille.</p>',
  })
);
```

---

## HDS 6.0.7 Cookie Consent Handling

In `hds-react` 6.0.7, `CookieConsentContextProvider` computes per-group SHA-256 checksums (`essential-custom`, `matomo`) from `siteSettings` and rejects any `city-of-helsinki-cookie-consents` cookie whose checksum does not match. Because of this, the old TestCafe static cookie injection no longer hides the banner.

Instead, `e2e/utils/cookieConsent.ts` exports `dismissCookieConsent(page)`, which uses Playwright's automatic Shadow DOM piercing to click `.hds-cc__required-cookies-button` if the banner is visible. `ProfilePage.goto()` calls this automatically; tests specifically covering cookie consent management should navigate directly with `page.goto(...)` without calling `dismissCookieConsent`.

---

## Local & CI Configuration

### Environment Variables

`playwright.config.ts` loads `.env.test.local` (if present) first, then `.env.test` as a fallback, without overwriting environment variables already supplied by CI.

Copy `.env.test.local.example` to `.env.test.local` and align values with your local or target Kukkuu API:

| Variable                         | Required For    | Description                                                                                                    |
| -------------------------------- | --------------- | -------------------------------------------------------------------------------------------------------------- |
| `BROWSER_TESTS_ENV_URL`          | All tests       | Target Kukkuu UI URL (e.g. `http://localhost:3000`).                                                           |
| `BROWSER_TESTS_JWT_SIGN_SECRET`  | `@live` tests   | 256-bit shared HS256 secret matching the Kukkuu API's `TOKEN_AUTH_SHARED_SECRET` / browser test secret.        |
| `BROWSER_TESTS_JWT_ISSUER`       | `@live` tests   | Expected JWT `iss` claim (defaults to `https://kukkuu-ui.test.hel.ninja`; set to match local/dev/staging API). |
| `BROWSER_TESTS_PROJECT_YEAR`     | `@live` tests   | Target project year for test children (default `2020`, matching `SUPPORTED_START_BIRTH_YEAR`).                 |
| `VITE_API_URI`                   | All tests       | Kukkuu GraphQL endpoint URL used for route matching (e.g. `http://localhost:8081/graphql`).                    |
| `VITE_CMS_URI`                   | `@mocked` tests | Headless CMS GraphQL URL used for CMS route mocking.                                                           |
| `VITE_OIDC_AUTHORITY`            | All tests       | OIDC authority URL (must match the running UI's config so the `sessionStorage` key matches).                   |
| `VITE_OIDC_CLIENT_ID`            | All tests       | OIDC client ID (must match the running UI's config).                                                           |
| `VITE_OIDC_KUKKUU_API_CLIENT_ID` | All tests       | Kukkuu API audience/client ID stored in `hds_login_api_token_storage_key`.                                     |
| `VITE_OIDC_AUDIENCES`            | Optional        | Comma-separated OIDC audiences seeded into `hds_login_api_token_storage_key`.                                  |

> **Tip:** `VITE_OIDC_AUTHORITY`, `VITE_OIDC_CLIENT_ID`, and `VITE_OIDC_KUKKUU_API_CLIENT_ID` in `.env.test.local` **must match** the values the running `kukkuu-ui` app was started/built with, because `hds-react` derives its `sessionStorage` key (`oidc.user:<authority>:<clientId>`) and Apollo token lookup from those exact values.

### Available Commands

```bash
# First-time setup: install Playwright browser binaries
pnpm test:e2e:install

# Run all E2E tests (both @live and @mocked)
pnpm test:e2e

# Run only mocked tests (no live Kukkuu API or JWT secret needed)
pnpm test:e2e:mocked

# Run only live-API integration tests
pnpm test:e2e:live

# Interactive Playwright UI mode / step-by-step debugger
pnpm test:e2e:ui
pnpm test:e2e:debug

# Typecheck E2E files separately
pnpm typecheck:e2e

# CI entrypoint (and backwards-compatible aliases)
pnpm test:e2e:ci
pnpm test:browser
pnpm test:browser:ci
```

### CI Pipeline Integration (`kukkuu-pipelines`)

The scripts and report paths match `kukkuu-admin` so Azure DevOps pipelines run without changes:

- `pnpm test:e2e:install` installs Playwright browsers.
- `pnpm test:e2e:ci` executes the full Playwright suite headless.
- JUnit XML report is written to `report/e2e-junit-results.xml`.
- HTML report is written to `report/html/`.
- Failure screenshots (full page), WebM videos, and first-retry traces are written to `report/test-results/` (Playwright records video natively without FFmpeg).

---

## Writing New Tests & Troubleshooting

### Conventions

- Import `test` and `expect` from `../fixtures/test`.
- Prefer accessible locators (`getByRole`, `getByLabel`, `getByText`) over CSS class selectors, and keep page selectors encapsulated in `e2e/pages/*Page.ts`.
- Tag specs with `@live` or `@mocked` so targeted runs stay fast.
- For `@live` tests that visit authenticated routes, call `registrationPage.ensureGuardianRegistered()` after navigating to `/fi/profile` so tests pass on both fresh databases and pre-seeded test environments.

### Troubleshooting

- **Profile redirects to `/fi/home#register` or login screen on `@live` runs:**
  - Verify `VITE_OIDC_AUTHORITY` and `VITE_OIDC_CLIENT_ID` in `.env.test.local` match the values in `public/env-config.js` (generated from `.env.development` / `.env.development.local` when `pnpm start` ran).
  - Verify `BROWSER_TESTS_JWT_SIGN_SECRET` and `BROWSER_TESTS_JWT_ISSUER` match the Kukkuu API's configuration.
  - Check the Playwright trace (`pnpm test:e2e:ui` or `report/html/index.html`) to inspect the `profileQuery` GraphQL response for `AUTHENTICATION_ERROR`.
- **Vitest tries to run Playwright specs:**
  - `vitest.config.ts` explicitly excludes `e2e/**`, `report/**`, `playwright-report/**`, and `test-results/**`.
- **ESLint flags `use()` in Playwright fixtures:**
  - `eslint.config.js` disables `react-hooks/rules-of-hooks` and `@vitest/*` rules specifically for `e2e/**/*.{ts,js}` and `playwright.config.ts`.
