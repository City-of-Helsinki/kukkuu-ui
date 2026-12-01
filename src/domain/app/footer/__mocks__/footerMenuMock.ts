import { MenuDocument } from '@city-of-helsinki/react-helsinki-headless-cms/apollo';
import { MockedResponse } from '@apollo/client/testing';

import AppConfig from '../../AppConfig';

/**
 * This is a mock of the response from the footer menu query.
 */
export const footerMenuQueryResponse = {
  data: {
    menu: {
      id: 'dGVybTo1Nw==',
      menuItems: {
        nodes: [
          {
            id: 'cG9zdDo0MjY=',
            parentId: null,
            order: 1,
            target: null,
            title: null,
            path: 'https://kukkuu.fi/fi',
            label: 'Kulttuurin kummilapset',
            connectedNode: null,
            __typename: 'MenuItem',
          },
          {
            id: 'cG9zdDo0Mjc=',
            parentId: null,
            order: 2,
            target: null,
            title: null,
            path: 'https://hkih.production.geniem.io/saavutettavuusseloste',
            label: 'Saavutettavuusseloste',
            connectedNode: null,
            __typename: 'MenuItem',
          },
        ],
        __typename: 'MenuToMenuItemConnection',
      },
      __typename: 'Menu',
    },
  },
} as const;

export const footerMenuMock: MockedResponse = {
  request: {
    query: MenuDocument,
    variables: {
      id: AppConfig.cmsFooterMenuNames['fi'],
      menuIdentifiersOnly: true,
    },
  },
  result: footerMenuQueryResponse,
};

export const emptyFooterMenuQueryResponse = {
  data: {
    menu: {
      id: 'empty-footer-menu',
      menuItems: {
        nodes: [],
      },
    },
  },
} as const;

export const prefetchableFooterMenuMock: MockedResponse = {
  request: {
    query: MenuDocument,
    variables: {
      id: AppConfig.cmsFooterMenuNames['fi'],
      menuIdentifiersOnly: true,
    },
  },
  result: {
    data: {
      menu: {
        id: 'footer-menu-prefetchable',
        menuItems: {
          nodes: [
            {
              id: 'footer-page-1',
              parentId: null,
              order: 1,
              target: null,
              title: null,
              path: '/fi/pages/kayttoehdot',
              label: 'Käyttöehdot',
              connectedNode: null,
              __typename: 'MenuItem',
            },
          ],
          __typename: 'MenuToMenuItemConnection',
        },
        __typename: 'Menu',
      },
    },
  },
};
