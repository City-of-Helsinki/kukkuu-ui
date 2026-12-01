import { renderHook, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { useProfileChildRouteAuthorization } from '../useProfileChildRouteAuthorization';

const mockNavigate = vi.fn();
const mockQueryIsChildOfProfile = vi.fn();
let mockParams: { childId?: string } = {};
let mockProfileContext = {
  profile: null as {
    children?: { edges?: Array<{ node?: { id: string } | null } | null> };
  } | null,
  isLoading: false,
  isFetchCalled: true,
};

vi.mock('react-router', async () => {
  const actual = await vi.importActual<typeof import('react-router')>(
    'react-router'
  );
  return {
    ...actual,
    useParams: () => mockParams,
    useLocation: () => ({ pathname: '/fi/profile/child/child-1/event/ev-1' }),
    useNavigate: () => mockNavigate,
  };
});

vi.mock('../../../../common/route/utils/useGetPathname', () => ({
  default: () => (path: string) => `/fi${path}`,
}));

vi.mock('../../../profile/hooks/useProfileContext', () => ({
  useProfileContext: () => mockProfileContext,
}));

vi.mock('../../../profile/route/useIsChildOfProfile', () => ({
  default: () => mockQueryIsChildOfProfile,
}));

describe('useProfileChildRouteAuthorization', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockParams = { childId: 'child-1' };
    mockProfileContext = {
      profile: {
        children: {
          edges: [{ node: { id: 'child-1' } }],
        },
      },
      isLoading: false,
      isFetchCalled: true,
    };
  });

  it('authorizes synchronously without async query when childId is in loaded profile', () => {
    const { result } = renderHook(() => useProfileChildRouteAuthorization());

    expect(result.current).toEqual({
      loading: false,
      isAuthorized: true,
    });
    expect(mockQueryIsChildOfProfile).not.toHaveBeenCalled();
    expect(mockNavigate).not.toHaveBeenCalled();
  });

  it('redirects to /wrong-login-method when childId is not in loaded profile', async () => {
    mockParams = { childId: 'foreign-child' };

    const { result } = renderHook(() => useProfileChildRouteAuthorization());

    expect(result.current).toEqual({
      loading: false,
      isAuthorized: false,
    });
    expect(mockQueryIsChildOfProfile).not.toHaveBeenCalled();

    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith(
        { pathname: '/fi/wrong-login-method' },
        expect.objectContaining({ state: expect.any(Object) })
      );
    });
  });

  it('falls back to async queryIsChildOfProfile when profile is not loaded yet', async () => {
    mockProfileContext = {
      profile: null,
      isLoading: true,
      isFetchCalled: false,
    };
    mockQueryIsChildOfProfile.mockResolvedValue(true);

    const { result } = renderHook(() => useProfileChildRouteAuthorization());

    expect(result.current.loading).toBe(true);

    await waitFor(() => {
      expect(mockQueryIsChildOfProfile).toHaveBeenCalledWith('child-1');
    });
  });
});
