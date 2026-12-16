import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import * as Sentry from '@sentry/browser';

import ProfileProvider from '../ProfileProvider';
import { useProfileContext } from '../hooks/useProfileContext';
import useProfileFetcher from '../hooks/useProfileFetcher';

vi.mock('@sentry/browser', () => ({
  captureException: vi.fn(),
}));

vi.mock('../hooks/useProfileFetcher');

function Consumer({
  onRefetchError,
  onRefetchComplete,
}: {
  onRefetchError?: (error: unknown) => void;
  onRefetchComplete?: () => void;
}) {
  const { profile, refetchProfile } = useProfileContext();

  return (
    <>
      <button onClick={() => void refetchProfile().then(onRefetchComplete)}>
        refetch profile
      </button>
      <button
        onClick={() =>
          void refetchProfile({ throwOnError: true }).catch(onRefetchError)
        }
      >
        refetch profile with errors
      </button>
      <div>{profile?.firstName ?? 'no-profile'}</div>
    </>
  );
}

describe('ProfileProvider', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('updates context profile after successful refetch', async () => {
    const user = userEvent.setup();
    const refetch = vi.fn().mockResolvedValue({
      data: {
        myProfile: {
          id: 'guardian-1',
          firstName: 'Updated name',
        },
      },
    });

    vi.mocked(useProfileFetcher).mockReturnValue({
      refetch,
      loading: false,
      called: true,
    } as any);

    render(
      <ProfileProvider>
        <Consumer />
      </ProfileProvider>
    );

    await user.click(screen.getByRole('button', { name: 'refetch profile' }));

    await waitFor(() => {
      expect(screen.getByText('Updated name')).toBeInTheDocument();
    });
  });

  it('captures the error when refetch fails', async () => {
    const user = userEvent.setup();
    const error = new Error('refetch failed');
    const refetch = vi.fn().mockRejectedValue(error);
    const onRefetchComplete = vi.fn();

    vi.mocked(useProfileFetcher).mockReturnValue({
      refetch,
      loading: false,
      called: true,
    } as any);

    render(
      <ProfileProvider>
        <Consumer onRefetchComplete={onRefetchComplete} />
      </ProfileProvider>
    );

    await user.click(screen.getByRole('button', { name: 'refetch profile' }));

    await waitFor(() => {
      expect(Sentry.captureException).toHaveBeenCalledWith(error);
      expect(onRefetchComplete).toHaveBeenCalled();
    });
  });

  it('propagates refetch failures when requested', async () => {
    const user = userEvent.setup();
    const error = new Error('refetch failed');
    const refetch = vi.fn().mockRejectedValue(error);
    const onRefetchError = vi.fn();

    vi.mocked(useProfileFetcher).mockReturnValue({
      refetch,
      loading: false,
      called: true,
    } as any);

    render(
      <ProfileProvider>
        <Consumer onRefetchError={onRefetchError} />
      </ProfileProvider>
    );

    await user.click(
      screen.getByRole('button', { name: 'refetch profile with errors' })
    );

    await waitFor(() => {
      expect(onRefetchError).toHaveBeenCalledWith(error);
    });
    expect(Sentry.captureException).not.toHaveBeenCalled();
  });
});
