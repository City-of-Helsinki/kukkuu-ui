# E2E Network Mocks (`e2e/mocks/`)

Domain-organized Playwright `page.route()` mocks for the **Kukkuu GraphQL API** and **WordPress Headless CMS**. For full architectural context (including shared JWT authentication and `@live` vs `@mocked` tests), see [docs/e2e-testing.md](../../docs/e2e-testing.md).

## Layout

```text
e2e/mocks/
├── graphql/
│   └── mockGraphQL.ts   # Generic operationName router using route.fallback()
├── api/                 # Kukkuu GraphQL API mocks (one file per domain)
│   ├── index.ts         # mockKukkuuApi(page, handlers)
│   └── profile.ts       # profileQuery & childByIdQuery factories
├── cms/                 # WordPress Headless CMS mocks (one file per domain)
│   ├── index.ts         # mockCmsApi(page, handlers) + createDefaultCmsMocks()
│   ├── navigation.ts    # languages, menu, notification
│   └── pages.ts         # page, pageByTemplate
└── index.ts             # Barrel export
```

## Quick Usage

```ts
import { test, expect } from '../fixtures/test';
import {
  createDefaultCmsMocks,
  createProfileApiMocks,
  mockCmsApi,
  mockKukkuuApi,
} from '../mocks';

test('example mocked profile @mocked', async ({
  mockedAuthPage,
  profilePage,
}) => {
  await mockCmsApi(mockedAuthPage, createDefaultCmsMocks());
  await mockKukkuuApi(
    mockedAuthPage,
    createProfileApiMocks({ firstName: 'Aino', children: [{ name: 'Leo' }] })
  );

  await profilePage.goto();
  await expect(profilePage.guardianSectionHeading).toBeVisible();
});
```

## Adding New Domain Mocks

1. Add a new file under `e2e/mocks/api/` (e.g. `events.ts`, `enrolment.ts`) or `e2e/mocks/cms/`.
2. Key every handler by the **exact GraphQL `operationName`** defined in `src/domain/**/queries/*.ts` or `mutations/*.ts` (for example `profileQuery`, `childByIdQuery`, `eventsSearchQuery`).
3. Include `__typename` fields so Apollo Client's normalized cache and union type narrowing behave identically to production.
4. Re-export factories from `e2e/mocks/api/index.ts` (or `cms/index.ts`) and `e2e/mocks/index.ts`.

## Composing Mocks with Live Endpoints

Playwright evaluates `page.route()` handlers in **LIFO (reverse registration) order**, and `mockGraphQLOperations` calls `route.fallback()` for any operation not present in your handler map. That means you can install baseline mocks (or `setupAuth` for a live API) first, and override a single query or mutation later in a test without affecting other requests.
