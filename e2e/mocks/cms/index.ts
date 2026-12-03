import type { Page } from '@playwright/test';

import { BrowserTestJWTConfig } from '../../jwt';
import {
  mockGraphQLOperations,
  type GraphQLHandlerMap,
} from '../graphql/mockGraphQL';
import { createCmsNavigationMocks } from './navigation';
import { createCmsPageMocks, type MockCmsPageOverrides } from './pages';

/**
 * Create a baseline set of WordPress Headless CMS GraphQL mocks covering
 * header/footer menus, languages, notifications, and page queries.
 */
export function createDefaultCmsMocks(
  pageOverrides: MockCmsPageOverrides = {}
): GraphQLHandlerMap {
  return {
    ...createCmsNavigationMocks(),
    ...createCmsPageMocks(pageOverrides),
  };
}

/**
 * Install Playwright GraphQL mocks for the WordPress Headless CMS
 * (`VITE_CMS_URI`).
 *
 * Unhandled operations fall back to previously registered routes or the live
 * CMS via `route.fallback()`.
 */
export async function mockCmsApi(
  page: Page,
  handlers: GraphQLHandlerMap = createDefaultCmsMocks()
): Promise<void> {
  await mockGraphQLOperations(
    page,
    BrowserTestJWTConfig.cmsGraphqlEndpoint,
    handlers
  );
}

export {
  createCmsNavigationMocks,
  createEmptyNotificationResponse,
  createMockLanguagesResponse,
  createMockMenuResponse,
} from './navigation';
export {
  createCmsPageMocks,
  createMockCmsPage,
  type MockCmsPageOverrides,
} from './pages';
