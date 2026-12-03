import type { Page } from '@playwright/test';

import { BrowserTestJWTConfig } from '../../jwt';
import {
  mockGraphQLOperations,
  type GraphQLHandlerMap,
} from '../graphql/mockGraphQL';

/**
 * Install Playwright GraphQL mocks for the Kukkuu API (`VITE_API_URI`).
 *
 * Unhandled operations fall back to previously registered routes or the live
 * backend via `route.fallback()`.
 */
export async function mockKukkuuApi(
  page: Page,
  handlers: GraphQLHandlerMap
): Promise<void> {
  await mockGraphQLOperations(
    page,
    BrowserTestJWTConfig.kukkuuApiGraphqlEndpoint,
    handlers
  );
}

export {
  createMockChild,
  createMockChildById,
  createMockProfile,
  createProfileApiMocks,
  type MockChildOverrides,
  type MockProfileOverrides,
} from './profile';
