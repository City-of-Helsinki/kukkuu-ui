import {
  Header,
  IconSignin,
  IconSignout,
  useAuthenticatedUser,
  useOidcClient,
} from 'hds-react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router';
import { useMatomo } from '@jonkoops/matomo-tracker-react';
import { toast } from 'react-toastify';

import useGetPathname from '../../../common/route/utils/useGetPathname';
import styles from './userNavigation.module.scss';
import useLogout from '../../auth/useLogout';
import { useProfileContext } from '../../profile/hooks/useProfileContext';
import AppConfig from '../AppConfig';
import {
  closeMobileMenu,
  closeUserDropdown,
  getUserDisplayInfo,
  type OidcProfileLike,
} from './navigationUtils';

export type UserNavigationProps = Readonly<{
  fixedRightPosition?: boolean;
  fullWidth?: boolean;
}>;

function UserNavigation({
  fixedRightPosition = true,
  fullWidth,
}: UserNavigationProps) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { isAuthenticated, login } = useOidcClient();
  const oidcUser = useAuthenticatedUser();
  const logout = useLogout();
  const isLoggedIn = isAuthenticated();
  const getPathname = useGetPathname();
  const { profile } = useProfileContext();
  const { trackEvent } = useMatomo();

  const closeMenus = () => {
    const wasDropdownOpen = closeUserDropdown();
    if (wasDropdownOpen) {
      // HDS ActionBarItem registers a capture-phase `document` click listener while open
      // that calls `stopImmediatePropagation()` on clicks outside itself. If `closeMobileMenu()`
      // clicked `#Menu` synchronously right after `closeUserDropdown()`, that listener would
      // still be attached and swallow the `#Menu` click. Defer until after React commits the
      // dropdown close and flushes `useEffect` cleanups (`rAF` + macrotask).
      if (typeof globalThis.requestAnimationFrame === 'function') {
        globalThis.requestAnimationFrame(() => {
          setTimeout(closeMobileMenu, 0);
        });
      } else {
        setTimeout(closeMobileMenu, 0);
      }
    } else {
      closeMobileMenu();
    }
  };

  if (!isLoggedIn) {
    const loginLabel = t('authentication.login.shortText');
    return (
      <Header.ActionBarItem
        id="signinButton"
        key="signinButton"
        icon={<IconSignin />}
        label={loginLabel}
        closeIcon={<IconSignin />}
        closeLabel={loginLabel}
        fixedRightPosition={fixedRightPosition}
        fullWidth={fullWidth}
        preventButtonResize
        className={styles.signInActionBarItem}
        onClick={() => {
          closeMenus();
          trackEvent({ category: 'action', action: 'Log in' });
          login();
        }}
      />
    );
  }

  const { fullName, initials } = getUserDisplayInfo(
    profile,
    oidcUser?.profile as OidcProfileLike
  );
  const displayLabel = fullName || t('navbar.profileDropdown.icon.label');

  return (
    <Header.ActionBarItem
      id="userDropdownButton"
      key="userDropdownButton"
      label={displayLabel}
      avatar={initials || undefined}
      fixedRightPosition={fixedRightPosition}
      fullWidth={fullWidth}
      className={styles.userDropdownActionBarItem}
      dropdownClassName={styles.userDropdown}
    >
      <Header.ActionBarSubItem
        id="profileButton"
        label={t('navbar.profileDropdown.profile.text')}
        onClick={() => {
          // Schedule menu closure without awaiting it so `navigate()` runs synchronously
          // inside the user click handler.
          closeMenus();
          const result = navigate(getPathname('/profile'));
          if (result) {
            result.catch(() => toast.error(t('navigation.error')));
          }
        }}
      />
      <Header.ActionBarSubItem
        id="helsinkiProfileButton"
        label={t('navbar.profileDropdown.helsinkiProfile.text')}
        external
        openInExternalDomainAriaLabel={`${t(
          'common.openInExternalDomainAriaLabel'
        )}. ${t('common.openInNewTabAriaLabel')}.`}
        onClick={() => {
          // Open synchronously before async timer so mobile browsers do not block it as a popup.
          globalThis.window?.open(
            AppConfig.helsinkiProfileUrl,
            '_blank',
            'noopener,noreferrer'
          );
          closeMenus();
        }}
      />
      <Header.ActionBarSubItem
        id="logoutButton"
        label={t('authentication.logout.text')}
        iconEnd={<IconSignout />}
        bold
        onClick={() => {
          closeMenus();
          logout();
        }}
      />
    </Header.ActionBarItem>
  );
}

export default UserNavigation;
