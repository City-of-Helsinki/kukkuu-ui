import { act, render, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {
  createMemoryRouter,
  Link,
  Outlet,
  RouterProvider,
} from 'react-router';

import ResetFocus from '../ResetFocus';
import { RESET_FOCUS_ID } from '../constants';

describe('ResetFocus', () => {
  it('focuses the reset focus element on mount outside router', async () => {
    render(<ResetFocus />);

    const resetFocusElement = document.getElementById(RESET_FOCUS_ID);
    expect(resetFocusElement).toBeTruthy();

    await waitFor(() => {
      expect(resetFocusElement).toHaveFocus();
    });
  });

  it('focuses on PUSH navigation and skips focus reset on POP (back) navigation', async () => {
    const user = userEvent.setup();

    const router = createMemoryRouter(
      [
        {
          element: (
            <>
              <ResetFocus />
              <Outlet />
            </>
          ),
          children: [
            {
              path: '/events',
              element: (
                <div>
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
    const resetFocusElement = document.getElementById(RESET_FOCUS_ID);
    expect(resetFocusElement).toBeTruthy();

    // Initial POP mount should not steal focus
    expect(resetFocusElement).not.toHaveFocus();

    // PUSH navigation should move focus to #reset-focus
    await user.click(getByRole('link', { name: 'Go to event' }));
    await waitFor(() => {
      expect(resetFocusElement).toHaveFocus();
    });

    // Blur before navigating back (POP)
    resetFocusElement?.blur();
    expect(resetFocusElement).not.toHaveFocus();

    await act(async () => {
      await router.navigate(-1);
    });
    await waitFor(() => {
      expect(getByRole('link', { name: 'Go to event' })).toBeInTheDocument();
    });
    expect(resetFocusElement).not.toHaveFocus();
  });

  it('focuses the #hash target instead of #reset-focus on PUSH navigation with a hash', async () => {
    const user = userEvent.setup();

    const router = createMemoryRouter(
      [
        {
          element: (
            <>
              <ResetFocus />
              <Outlet />
            </>
          ),
          children: [
            {
              path: '/events',
              element: (
                <div>
                  <Link to="/event/1#section">Go to section</Link>
                </div>
              ),
            },
            {
              path: '/event/1',
              element: (
                <div>
                  <h1>Event details</h1>
                  <section id="section" tabIndex={-1}>
                    Target section
                  </section>
                </div>
              ),
            },
          ],
        },
      ],
      { initialEntries: ['/events'] }
    );

    const { getByRole, getByText } = render(<RouterProvider router={router} />);
    const resetFocusElement = document.getElementById(RESET_FOCUS_ID);

    await user.click(getByRole('link', { name: 'Go to section' }));

    await waitFor(() => {
      expect(getByText('Target section')).toHaveFocus();
    });
    expect(resetFocusElement).not.toHaveFocus();
  });
});
