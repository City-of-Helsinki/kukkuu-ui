import { useLocation, useNavigate, useParams } from 'react-router';
import { useEffect, useMemo } from 'react';
import { useOidcClient } from 'hds-react';

import useGetPathname from '../../../common/route/utils/useGetPathname';
import useIsChildOfProfile from '../../profile/route/useIsChildOfProfile';
import { useAuthorization } from '../../auth/useAuthorization';
import { useProfileContext } from '../../profile/hooks/useProfileContext';

const unauthorizedPath = '/unauthorized';
const wrongCredentialsPath = '/wrong-login-method';

/**
 * Check if the child belongs to the profile and redirects away
 * from the page that the user was forbidden to access to.
 * */
export const useProfileChildRouteAuthorization = () => {
  const { childId } = useParams<{ childId?: string }>();
  const getPathname = useGetPathname();
  const location = useLocation();
  const {
    profile,
    isLoading: isProfileLoading,
    isFetchCalled: isProfileFetchCalled,
  } = useProfileContext();
  const queryIsChildOfProfile = useIsChildOfProfile();
  const isChildInLoadedProfile = useMemo(() => {
    if (!childId || !profile) {
      return null;
    }
    return Boolean(
      profile.children?.edges?.some((edge) => edge?.node?.id === childId)
    );
  }, [childId, profile]);

  // If no childId is given, authorization is synchronously true.
  // If profile is already loaded in context, resolve child ownership synchronously
  // to avoid an async loading spinner flash on in-app navigations.
  const authorization = useMemo(() => {
    if (!childId) {
      return true;
    }
    if (isChildInLoadedProfile !== null) {
      return isChildInLoadedProfile;
    }
    return () => queryIsChildOfProfile(childId);
  }, [childId, isChildInLoadedProfile, queryIsChildOfProfile]);

  const [loadingIsAuthorized, isAuthorized] = useAuthorization(authorization);
  const { isAuthenticated, isRenewing } = useOidcClient();
  const isUserAuthenticated = Boolean(isAuthenticated?.());
  const isAuthRenewing = Boolean(isRenewing?.());
  const navigate = useNavigate();

  useEffect(() => {
    // If the childId is not given, the permission is not needed.
    // If the isAuthorized is set to false with the loading, it means that the check is done!
    if (
      profile &&
      childId &&
      isProfileFetchCalled &&
      !isAuthorized &&
      !loadingIsAuthorized &&
      !isProfileLoading
    ) {
      // eslint-disable-next-line no-console
      console.warn(
        'The user should be navigated away from child page, since the user was not authorized to view the content',
        {
          profile,
          childId,
          isProfileFetchCalled,
          isAuthorized,
          loadingIsAuthorized,
          isProfileLoading,
          pathname: location.pathname,
        }
      );
      // eslint-disable-next-line no-console
      console.info(
        `The user is logged in, but unauthorized to view the page. Redirect to '${wrongCredentialsPath}'.`
      );
      navigate(
        {
          pathname: getPathname(wrongCredentialsPath),
        },
        { state: { from: location } }
      );
    }
  }, [
    childId,
    getPathname,
    isAuthorized,
    isProfileFetchCalled,
    isProfileLoading,
    loadingIsAuthorized,
    location,
    navigate,
    profile,
  ]);

  useEffect(() => {
    if (
      childId &&
      !profile &&
      !isProfileLoading &&
      !loadingIsAuthorized &&
      !isUserAuthenticated &&
      !isAuthRenewing &&
      !location.pathname.includes(unauthorizedPath) // prevent forever loop
    ) {
      // eslint-disable-next-line no-console
      console.info(
        `The user is not logged in. Redirect to '${unauthorizedPath}'.`
      );
      navigate(
        {
          pathname: getPathname(unauthorizedPath),
          search: `?next=${location.pathname}`,
        },
        { state: { from: location } }
      );
    }
  }, [
    childId,
    getPathname,
    isAuthRenewing,
    isProfileLoading,
    isUserAuthenticated,
    loadingIsAuthorized,
    location,
    navigate,
    profile,
  ]);

  return {
    loading: loadingIsAuthorized || (Boolean(childId) && isProfileLoading),
    isAuthorized,
  };
};
