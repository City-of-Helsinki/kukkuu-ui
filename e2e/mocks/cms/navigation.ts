import type { GraphQLHandlerMap } from '../graphql/mockGraphQL';

export function createMockLanguagesResponse() {
  return {
    data: {
      languages: [
        {
          code: 'FI',
          id: 'TGFuZ3VhZ2U6Zmk=',
          locale: 'fi',
          name: 'Suomi',
          slug: 'fi',
          __typename: 'Language',
        },
        {
          code: 'SV',
          id: 'TGFuZ3VhZ2U6c3Y=',
          locale: 'sv',
          name: 'Svenska',
          slug: 'sv',
          __typename: 'Language',
        },
        {
          code: 'EN',
          id: 'TGFuZ3VhZ2U6ZW4=',
          locale: 'en',
          name: 'English',
          slug: 'en',
          __typename: 'Language',
        },
      ],
    },
  };
}

export function createMockMenuResponse(id = 'mock-menu') {
  return {
    data: {
      menu: {
        id,
        menuItems: {
          nodes: [],
          __typename: 'MenuToMenuItemConnection',
        },
        __typename: 'Menu',
      },
    },
  };
}

export function createEmptyNotificationResponse() {
  return {
    data: {
      notification: null,
    },
  };
}

export function createCmsNavigationMocks(): GraphQLHandlerMap {
  return {
    languages: createMockLanguagesResponse(),
    menu: (variables) =>
      createMockMenuResponse(String(variables.id ?? 'mock-menu')),
    notification: createEmptyNotificationResponse(),
  };
}
