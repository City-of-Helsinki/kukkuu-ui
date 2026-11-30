import { act, renderHook } from '@testing-library/react';
import {
  useLazyQuery,
  type LazyQueryResultTuple,
  type OperationVariables,
  type QueryResult,
} from '@apollo/client';
import { describe, expect, it, vi, beforeEach } from 'vitest';

import useProfileFetcher from '../useProfileFetcher';
import { useIsAuthorizationReady } from '../../../auth/useIsAuthorizationReady';
import type { ProfileQuery } from '../../../api/generatedTypes/graphql';

vi.mock('../../../auth/useIsAuthorizationReady', () => ({
  useIsAuthorizationReady: vi.fn(),
}));

vi.mock('../useReduxProfileState', () => ({
  default: () => ({
    onSuccess: vi.fn(),
    onError: vi.fn(),
  }),
}));

vi.mock('@apollo/client', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@apollo/client')>();
  return {
    ...actual,
    useLazyQuery: vi.fn(),
  };
});

describe('useProfileFetcher', () => {
  const setProfileToContext = vi.fn();
  const fetchProfile = vi.fn();
  const refetch = vi.fn();
  let capturedOnCompleted: ((data: { myProfile: unknown }) => void) | undefined;
  let queryLoading = false;

  beforeEach(() => {
    vi.clearAllMocks();
    queryLoading = false;
    capturedOnCompleted = undefined;

    vi.mocked(useLazyQuery<ProfileQuery>).mockImplementation(
      (_doc, options) => {
        capturedOnCompleted =
          options?.onCompleted as typeof capturedOnCompleted;
        const result: Partial<QueryResult<ProfileQuery>> = {
          data: undefined,
          loading: queryLoading,
          refetch,
        };
        return [fetchProfile, result] as LazyQueryResultTuple<
          ProfileQuery,
          OperationVariables
        >;
      }
    );
  });

  it('reports loading during initial auth renewal, then keeps loading false during subsequent token renewals', () => {
    // 1. Initial auth / token fetch in progress before profile has ever been fetched
    vi.mocked(useIsAuthorizationReady).mockReturnValue([false, true]);
    const { result, rerender } = renderHook(() =>
      useProfileFetcher({ setProfileToContext })
    );

    expect(result.current.loading).toBe(true);
    expect(result.current.called).toBe(false);
    expect(fetchProfile).not.toHaveBeenCalled();

    // 2. Auth ready -> triggers profile fetch
    vi.mocked(useIsAuthorizationReady).mockReturnValue([true, false]);
    queryLoading = true;
    rerender();

    expect(fetchProfile).toHaveBeenCalledTimes(1);
    expect(result.current.loading).toBe(true);

    // 3. Initial profile fetch completes -> loading becomes false, called becomes true
    act(() => {
      queryLoading = false;
      capturedOnCompleted?.({
        myProfile: { id: 'guardian-1', firstName: 'Maija' },
      });
    });

    expect(result.current.called).toBe(true);
    expect(result.current.loading).toBe(false);

    // 4. Periodic silent token renewal starts (isReady=false, loginInProgress=true)
    vi.mocked(useIsAuthorizationReady).mockReturnValue([false, true]);
    rerender();

    expect(result.current.loading).toBe(false);

    // 5. Token renewal completes -> background profile fetch does not flip loading to true
    vi.mocked(useIsAuthorizationReady).mockReturnValue([true, false]);
    queryLoading = true;
    rerender();

    expect(result.current.loading).toBe(false);
  });
});
