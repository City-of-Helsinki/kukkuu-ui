import { act, render } from '@testing-library/react';
import {
  createMemoryRouter,
  Link,
  Outlet,
  RouterProvider,
} from 'react-router';
import userEvent from '@testing-library/user-event';

import { ScrollToTop } from '../RouteUtils';

describe('ScrollToTop', () => {
  it('scrolls to top on PUSH navigation and preserves scroll position on POP (back) navigation', async () => {
    const user = userEvent.setup();
    const scrollToSpy = vi
      .spyOn(globalThis.window, 'scrollTo')
      .mockImplementation(() => {});

    const router = createMemoryRouter(
      [
        {
          element: (
            <>
              <ScrollToTop />
              <Outlet />
            </>
          ),
          children: [
            {
              path: '/events',
              element: (
                <div>
                  <h1>Events</h1>
                  <Link to="/event/1">Go to event</Link>
                </div>
              ),
            },
            {
              path: '/event/1',
              element: <h1>Event details</h1>,
            },
          ],
        },
      ],
      { initialEntries: ['/events'] }
    );

    const { getByRole } = render(<RouterProvider router={router} />);

    // Initial mount is POP: should not force scrollTo(0, 0)
    expect(scrollToSpy).not.toHaveBeenCalled();

    // Navigating via Link (PUSH) should scroll to top
    await user.click(getByRole('link', { name: 'Go to event' }));
    expect(scrollToSpy).toHaveBeenCalledTimes(1);
    expect(scrollToSpy).toHaveBeenCalledWith(0, 0);

    // Navigating back (POP) should NOT scroll to top
    scrollToSpy.mockClear();
    await act(async () => {
      await router.navigate(-1);
    });
    expect(scrollToSpy).not.toHaveBeenCalled();

    scrollToSpy.mockRestore();
  });
});
