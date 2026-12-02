import 'react-toastify/dist/ReactToastify.css';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Outlet, ScrollRestoration, useParams } from 'react-router';

import PageLayout from './layout/PageLayout';
import useHashAnchorLinks from './useHashAnchorLinks';
import AppTitleAnnouncer from './AppTitleAnnouncer';
import AppConfig from './AppConfig';
import CimodeIndicator from '../../common/translation/cimode/CimodeIndicator';
import useCimodeSync from '../../common/translation/cimode/useCimodeSync';
import { SUPPORT_LANGUAGES } from '../../common/translation/TranslationConstants';
import WithProfileChildRouteAuthorization from './routes/WithProfileChildRouteAuthorization';

const ProtectedOutlet = WithProfileChildRouteAuthorization(Outlet);
const supportedLocales = Object.values(SUPPORT_LANGUAGES) as string[];

const Layout = () => {
  const { i18n } = useTranslation();
  const { locale } = useParams<{ locale?: string }>();

  useEffect(() => {
    if (
      locale &&
      supportedLocales.includes(locale) &&
      locale !== i18n.language
    ) {
      void i18n.changeLanguage(locale);
    }
  }, [i18n, locale]);

  useHashAnchorLinks();
  useCimodeSync();

  return (
    <>
      <ScrollRestoration />
      <PageLayout>
        <AppTitleAnnouncer />
        <ProtectedOutlet />
      </PageLayout>
      {AppConfig.translationToolEnabled && <CimodeIndicator />}
    </>
  );
};

export default Layout;
