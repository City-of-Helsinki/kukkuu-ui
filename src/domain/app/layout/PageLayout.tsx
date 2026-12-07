import { HelmetProvider } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router';

import useCmsCacheRevalidation from '../../headlessCms/hooks/useCmsCacheRevalidation';
import { stripLocaleFromUri } from '../../../utils/cmsUtils';
import ResetFocus from '../../../common/components/resetFocus/ResetFocus';
import Navigation from '../navigation/Navigation';
import Notification from '../notification/Notification';
import Footer from '../footer/Footer';
import styles from './pageLayout.module.scss';
import MainLandmark from './MainLandmark';
import CookieConsent from '../../cookieConsent/CookieConsent';

type PageLayoutProps = Readonly<{
  children: React.ReactNode;
  /**
   * Set to `true` only on routes whose loaded page component renders its own
   * `<main id={MAIN_CONTENT_ID}>` landmark (e.g. RHHC `PageContent`), so
   * `PageLayout` renders a `<div>` instead of nesting `<main>` elements.
   *
   * Routes enabling this must still wrap any non-`PageContent` states
   * (loading skeleton, error, not-found) in `<main id={MAIN_CONTENT_ID} tabIndex={-1}>`.
   */
  hasOwnMainLandmark?: boolean;
}>;

function PageLayout({
  children,
  hasOwnMainLandmark = false,
}: PageLayoutProps) {
  const { t } = useTranslation();
  useCmsCacheRevalidation();
  const { pathname } = useLocation();

  const isCookieConsentPage =
    stripLocaleFromUri(pathname).replace(/\/$/, '') === '/cookie-consent';

  return (
    <HelmetProvider>
      <div className={styles.pageWrapper}>
        <div>
          <ResetFocus />
          <Navigation />
          <Notification />
        </div>

        {hasOwnMainLandmark ? (
          <div className={styles.pageBody}>{children}</div>
        ) : (
          <MainLandmark className={styles.pageBody}>{children}</MainLandmark>
        )}

        {!isCookieConsentPage && <CookieConsent appName={t('appName')} />}
        <Footer />
      </div>
    </HelmetProvider>
  );
}

export default PageLayout;
