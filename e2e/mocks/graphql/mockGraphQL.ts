import type { Page, Request, Route } from '@playwright/test';

export type GraphQLVariables = Record<string, unknown>;

export type GraphQLResponseBody<TData = Record<string, unknown>> = {
  data?: TData | null;
  errors?: Array<{
    message: string;
    extensions?: Record<string, unknown>;
  }>;
};

export type GraphQLOperationHandler<
  TData = Record<string, unknown>,
  TVariables extends GraphQLVariables = GraphQLVariables,
> =
  | GraphQLResponseBody<TData>
  | ((
      variables: TVariables,
      request: Request
    ) =>
      | GraphQLResponseBody<TData>
      | Promise<GraphQLResponseBody<TData>>);

export type GraphQLHandlerMap = Record<
  string,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  GraphQLOperationHandler<any, any>
>;

type ParsedGraphQLRequest = {
  operationName?: string;
  query?: string;
  variables?: GraphQLVariables;
};

function extractOperationName(payload: ParsedGraphQLRequest): string | null {
  if (payload.operationName) {
    return payload.operationName;
  }
  if (payload.query) {
    const match = /\b(?:query|mutation)\s+(\w+)/.exec(payload.query);
    if (match?.[1]) {
      return match[1];
    }
  }
  return null;
}

/**
 * Intercept a GraphQL endpoint and fulfill requests matching `handlers` by
 * `operationName`.
 *
 * Any request whose `operationName` is not present in `handlers` (or non-POST
 * requests) calls `route.fallback()` so Playwright delegates to previously
 * registered routes (such as `installOidcMocks()` or lower-priority defaults)
 * or the live network.
 */
export async function mockGraphQLOperations(
  page: Page,
  endpointUrl: string | RegExp,
  handlers: GraphQLHandlerMap
): Promise<void> {
  await page.route(endpointUrl, async (route: Route) => {
    const request = route.request();
    if (request.method() !== 'POST') {
      await route.fallback();
      return;
    }

    let payload: ParsedGraphQLRequest | null;
    try {
      payload = request.postDataJSON() as ParsedGraphQLRequest | null;
    } catch {
      await route.fallback();
      return;
    }

    if (!payload) {
      await route.fallback();
      return;
    }

    const operationName = extractOperationName(payload);
    if (!operationName || !(operationName in handlers)) {
      await route.fallback();
      return;
    }

    const handler = handlers[operationName];
    const responseBody =
      typeof handler === 'function'
        ? await handler(payload.variables ?? {}, request)
        : handler;

    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(responseBody),
    });
  });
}
