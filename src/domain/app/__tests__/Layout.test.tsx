import { act, render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MockedResponse } from '@apollo/client/testing';
import { graphql, HttpResponse } from 'msw';
import { createMemoryRouter, Link, RouterProvider } from 'react-router';

import TestProviders from '../../../common/test/TestProviders';
import Layout from '../Layout';
import { footerMenuMock } from '../footer/__mocks__/footerMenuMock';
import { languagesMock } from '../footer/__mocks__/languagesMock';
import { headerMenuMock } from '../navigation/__mocks__/headerMenuMock';
import { notificationMock } from '../notification/__mocks__/notificationMock';
import { server } from '../../../test/msw/server';
import AppConfig from '../AppConfig';
import pageQueryResponse from './__mocks__/pageQueryResponse';

vi.mock('../../cookieConsent/CookieConsent', () => ({
  default: () => null,
}));

const mocks: MockedResponse[] = [
  footerMenuMock,
  headerMenuMock,
  languagesMock,
  notificationMock,
];

beforeEach(() => {
  const headlessCms = graphql.link(AppConfig.cmsUri);
  server.use(
    headlessCms.query('page', () => HttpResponse.json({ ...pageQueryResponse }))
  );
});

it('renders without crashing', () => {
  const router = createMemoryRouter([{ path: '/', element: <Layout /> }], {
    initialEntries: ['/'],
  });
  const { container } = render(
    <TestProviders mocks={mocks} withoutRouter>
      <RouterProvider router={router} />
    </TestProviders>
  );
  expect(container).toMatchSnapshot();
});

it('restores saved scroll position on POP (back) navigation and scrolls to top on PUSH', async () => {
  const user = userEvent.setup();
  let currentScrollY = 0;
  const scrollYDescriptor = Object.getOwnPropertyDescriptor(
    globalThis.window,
    'scrollY'
  );
  Object.defineProperty(globalThis.window, 'scrollY', {
    configurable: true,
    get: () => currentScrollY,
  });
  const scrollToSpy = vi
    .spyOn(globalThis.window, 'scrollTo')
    .mockImplementation((_x, y) => {
      if (typeof y === 'number') {
        currentScrollY = y;
      }
    });

  try {
    const router = createMemoryRouter(
      [
        {
          path: '/:locale/*',
          element: <Layout />,
          children: [
            {
              path: 'events',
              element: <Link to="/fi/event/1">Open event</Link>,
            },
            {
              path: 'event/1',
              element: <h1>Event details</h1>,
            },
          ],
        },
      ],
      { initialEntries: ['/fi/events'] }
    );

    const { getByRole } = render(
      <TestProviders mocks={mocks} withoutRouter>
        <RouterProvider router={router} />
      </TestProviders>
    );

    expect(globalThis.window.history.scrollRestoration).toBe('manual');

    // Simulate scrolling down to a lower card before clicking it
    currentScrollY = 2400;
    scrollToSpy.mockClear();

    await user.click(getByRole('link', { name: 'Open event' }));
    expect(scrollToSpy).toHaveBeenCalledWith(0, 0);

    // Navigate back (POP) — ScrollRestoration should restore saved scrollY (2400)
    scrollToSpy.mockClear();
    await act(async () => {
      await router.navigate(-1);
    });
    expect(scrollToSpy).toHaveBeenCalledWith(0, 2400);
  } finally {
    scrollToSpy.mockRestore();
    if (scrollYDescriptor) {
      Object.defineProperty(globalThis.window, 'scrollY', scrollYDescriptor);
    }
  }
});
