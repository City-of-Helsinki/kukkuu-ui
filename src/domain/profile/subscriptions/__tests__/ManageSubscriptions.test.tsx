import { render, screen, waitFor, within } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { MockedProvider } from '@apollo/client/testing';
import { I18nextProvider } from 'react-i18next';
import i18n from 'i18next';
import { toast } from 'react-toastify';
import { MemoryRouter } from 'react-router';
import { useOidcClient } from 'hds-react';
import { HelmetProvider } from 'react-helmet-async';

import ManageSubscriptions from '../ManageSubscriptions';
import { MyCommunicationSubscriptionsDocument } from '../../../api/generatedTypes/graphql';

vi.mock('react-i18next', async () => {
  const actual = await vi.importActual('react-i18next');
  return {
    ...actual,
    useTranslation: () => ({
      t: (str: string) => str,
      i18n: {
        changeLanguage: () => new Promise(() => {}),
      },
    }),
  };
});

vi.mock('react-toastify', () => ({
  toast: {
    error: vi.fn(),
  },
}));
vi.mock('hds-react', async () => ({
  ...(await vi.importActual<object>('hds-react')),
  useOidcClient: vi.fn(),
}));

describe('ManageSubscriptions', () => {
  const createMock = ({
    withData = true,
    withError = false,
    isAuthenticated = true,
  }: {
    withData?: boolean;
    withError?: boolean;
    isAuthenticated?: boolean;
  }) => {
    const myCommunicationSubscriptions = withData
      ? {
          firstName: 'Test',
          hasAcceptedCommunication: true,
          lastName: 'Guy',
          language: 'fi',
        }
      : undefined;

    vi.mocked(useOidcClient).mockReturnValue({
      isAuthenticated: () => isAuthenticated,
    } as any);

    return [
      {
        request: {
          query: MyCommunicationSubscriptionsDocument,
          variables: { authToken: null },
        },
        ...(withError
          ? {
              error: new Error('Error'),
            }
          : {
              result: {
                data: {
                  myCommunicationSubscriptions,
                },
              },
            }),
      },
    ];
  };

  const renderComponent = (mocks: any) =>
    render(
      <MockedProvider mocks={mocks} addTypename={false}>
        <I18nextProvider i18n={i18n}>
          <HelmetProvider>
            <MemoryRouter>
              <ManageSubscriptions />
            </MemoryRouter>
          </HelmetProvider>
        </I18nextProvider>
      </MockedProvider>
    );

  it('renders title and description', async () => {
    const mocks = createMock({});
    renderComponent(mocks);

    await waitFor(() => {
      expect(
        screen.getByRole('heading', { name: 'subscriptions.manage.title' })
      ).toBeInTheDocument();
    });
    expect(
      screen.getByText('subscriptions.manage.description')
    ).toBeInTheDocument();
  });

  it('renders the ManageSubscriptionsForm', async () => {
    const mocks = createMock({});
    renderComponent(mocks);

    const form = await screen.findByRole('form', {
      name: 'subscriptions.manage.title',
    });

    expect(
      screen.getByRole('heading', { name: 'subscriptions.manage.title' })
    ).toBeInTheDocument();
    expect(
      screen.getByText('subscriptions.manage.description')
    ).toBeInTheDocument();

    expect(
      within(form).getByRole('checkbox', {
        name: 'subscriptions.manage.form.fields.hasAcceptedCommunication.label',
      })
    ).toBeInTheDocument();
    expect(
      within(form).getByRole('button', {
        name: 'subscriptions.manage.form.submit.button.label',
      })
    ).toBeInTheDocument();
  });

  it('shows error toast if there is an error and user is logged in', async () => {
    const mocks = createMock({ withError: true, isAuthenticated: true });
    renderComponent(mocks);

    await waitFor(() => {
      expect(toast.error).toHaveBeenCalledWith(
        'subscriptions.manage.form.query.authenticatedErrorMessage',
        {
          toastId: 'MyCommunicationSubscriptionsQuery',
          delay: 3000,
          autoClose: false,
        }
      );
    });

    expect(screen.getByRole('alert')).toHaveTextContent(
      'subscriptions.manage.form.query.authenticatedErrorMessage'
    );
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });
});
