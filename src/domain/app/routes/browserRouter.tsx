import {
  createBrowserRouter,
  redirect,
  replace,
  type LoaderFunctionArgs,
  type RouteObject,
} from 'react-router';
import trim from 'lodash/trim';

import i18n from '../../../common/translation/i18n/i18nInit';
import {
  DEFAULT_LANGUAGE,
  SUPPORT_LANGUAGES,
} from '../../../common/translation/TranslationConstants';
import AppConfig from '../AppConfig';
import { cmsArticleLoader, cmsPageLoader } from './cmsLoaders';
import { getLegacyCmsPageRedirectRoutes } from './legacyCmsRedirectRoutes';
import AppRoute from '../AppRoute';
import Layout from '../Layout';
import Home from '../../home/Home';
import NotEligible from '../../registration/notEligible/NotEligible';
import WrongLoginMethod from '../../auth/WrongLoginMethod';
import RegistrationForm from '../../registration/form/RegistrationForm';
import Welcome from '../../registration/welcome/Welcome';
import Profile from '../../profile/Profile';
import HeadlessCmsPage from '../../headlessCms/HeadlessCmsPage';
import ArticleArchivePage from '../../article/ArticleArchivePage';
import ArticlePage from '../../article/ArticlePage';
import ProfileChildRedirect from './ProfileChildRedirect';
import ProfileChildEventsRedirect from './ProfileChildEventsRedirect';
import SearchRedirect from './SearchRedirect';
import ChildEventsSearch from '../../event/search/ChildEventsSearch';
import EventGroupPage from '../../eventGroup/EventGroupPage';
import Event from '../../event/Event';
import LegacyEventRedirect from './LegacyEventRedirect';
import CookieConsentPage from '../../cookieConsent/CookieConsentPage';
import Unauthorized from '../../auth/Unauthorized';
import ManageCommunicationSubscriptions from '../../profile/subscriptions/ManageSubscriptions';
import NotFound from '../notFound/NotFound';
import KukkuuHDSLoginCallbackHandler from '../../auth/KukkuuHDSLoginCallbackHandler';
import SilentRenewRedirect from './SilentRenewRedirect';
import ApplicationError from '../errorElement/ApplicationError';

export { cmsArticleLoader, cmsPageLoader };

const supportedLocales = Object.values(SUPPORT_LANGUAGES) as string[];

/**
 * Redirects unprefixed routes (e.g. `/events`, `/profile/child/...`) to the active
 * locale prefix before React Router renders any child route, preventing a flash of
 * the front page (`Home`) or `NotFound` during client-side navigation.
 */
export const localeRedirectLoader = ({
  params,
  request,
}: Pick<LoaderFunctionArgs, 'params' | 'request'>) => {
  const locale = params.locale;
  if (locale && supportedLocales.includes(locale)) {
    return null;
  }
  const url = new URL(request.url);
  const activeLocale = supportedLocales.includes(i18n.language)
    ? i18n.language
    : DEFAULT_LANGUAGE;
  const isCurrentWindowPath =
    globalThis.window?.location?.pathname === url.pathname;
  const hash =
    url.hash ||
    (isCurrentWindowPath ? globalThis.window.location.hash : '');
  const target = `/${activeLocale}${url.pathname}${url.search}${hash}`;
  return isCurrentWindowPath ? replace(target) : redirect(target);
};

/**
 * Generates the application route hierarchy.
 *
 * Configures top-level auth and callback routes, locale routing wrapper,
 * registration and profile views, event search and occurrences, article archives,
 * and dynamic CMS page fallbacks.
 *
 * @returns Array of RouteObject configurations for React Router.
 */
export const getAppRoutes = (): RouteObject[] => [
  {
    path: '/',
    loader: localeRedirectLoader,
  },
  {
    path: '/callback',
    Component: KukkuuHDSLoginCallbackHandler,
  },
  {
    path: '/silent_renew',
    element: <SilentRenewRedirect />,
  },
  {
    path: '/silent_renew.html',
  },
  {
    path: '/:locale/*',
    Component: Layout,
    loader: localeRedirectLoader,
    shouldRevalidate: ({ currentParams, nextParams }) =>
      currentParams.locale !== nextParams.locale,
    errorElement: <ApplicationError />,
    children: [
      {
        index: true,
        element: <AppRoute titleKey="appName" element={<Home />} />,
      },
      {
        path: 'home',
        element: <AppRoute titleKey="appName" element={<Home />} />,
      },
      {
        path: 'unauthorized',
        element: (
          <AppRoute
            titleKey="auth.unauthorized.title"
            element={<Unauthorized />}
          />
        ),
      },
      {
        path: 'wrong-login-method',
        element: (
          <AppRoute
            titleKey="auth.wrongLoginMethod.title"
            element={<WrongLoginMethod />}
          />
        ),
      },
      {
        path: 'cookie-consent',
        element: (
          <AppRoute
            titleKey="cookieConsent.title"
            element={<CookieConsentPage />}
          />
        ),
      },
      {
        path: 'registration/not-eligible',
        element: (
          <AppRoute
            titleKey="registration.notEligible.title"
            element={<NotEligible />}
          />
        ),
      },
      {
        path: 'registration/form',
        element: (
          <AppRoute
            isPrivate
            titleKey="registration.heading"
            element={<RegistrationForm />}
          />
        ),
      },
      {
        path: 'registration/success',
        element: (
          <AppRoute
            isPrivate
            titleKey="registration.welcome.hero.header"
            element={<Welcome />}
          />
        ),
      },
      {
        path: 'events',
        element: (
          <AppRoute
            isPrivate
            titleKey="search.title"
            element={<ChildEventsSearch />}
          />
        ),
      },
      {
        path: 'search',
        element: (
          <AppRoute
            isPrivate
            titleKey="search.title"
            element={<SearchRedirect />}
          />
        ),
      },
      {
        path: 'profile/*',
        children: [
          {
            index: true,
            element: (
              <AppRoute titleKey="profile.heading" element={<Profile />} />
            ),
          },
          {
            path: 'subscriptions',
            element: (
              <AppRoute
                titleKey="subscriptions.manage.title"
                element={<ManageCommunicationSubscriptions />}
              />
            ),
          },
          {
            path: 'child/:childId/*',
            children: [
              {
                index: true,
                element: (
                  <AppRoute
                    titleKey="profile.heading"
                    element={<ProfileChildRedirect />}
                  />
                ),
              },
              {
                path: 'events',
                element: (
                  <AppRoute
                    titleKey="search.title"
                    element={<ProfileChildEventsRedirect />}
                  />
                ),
              },
              {
                path: 'event-group/:eventGroupId',
                element: <AppRoute noTitle element={<EventGroupPage />} />,
              },
              {
                path: 'event/:eventId',
                element: <AppRoute noTitle element={<Event />} />,
              },
              {
                path: 'event/:eventId/past',
                element: <AppRoute noTitle element={<Event />} />,
              },
              /** @deprecated Legacy route for external ticket system enrolled view. Redirects to unified event page. */
              {
                path: 'event/:eventId/external-enrolment',
                element: (
                  <AppRoute
                    noTitle
                    element={<LegacyEventRedirect />}
                  />
                ),
              },
              /**
               * @deprecated Legacy route for external ticket system redirect/claim view.
               * Redirects to unified event page.
               */
              {
                path: 'event/:eventId/redirect',
                element: (
                  <AppRoute
                    noTitle
                    element={<LegacyEventRedirect />}
                  />
                ),
              },
              /**
               * @deprecated Legacy route still linked from backend e-mails (`occurrence_enrol_url`).
               * Redirects to the unified event details page.
               */
              {
                path: 'event/:eventId/occurrence/:occurrenceId/enrol',
                element: (
                  <AppRoute
                    noTitle
                    element={<LegacyEventRedirect hash="" />}
                  />
                ),
              },
            ],
          },
          {
            path: '*',
            Component: NotFound,
          },
        ],
      },
      {
        // Configured via AppConfig.cmsPagesContextPath (originally set to '/pages')
        path: (() => {
          const prefix = trim(AppConfig.cmsPagesContextPath, '/');
          return prefix ? `${prefix}/*` : '*';
        })(),
        Component: HeadlessCmsPage,
        loader: cmsPageLoader,
        handle: { hasOwnMainLandmark: true },
      },
      ...getLegacyCmsPageRedirectRoutes(),
      {
        path: trim(AppConfig.cmsArticlesContextPath, '/'),
        children: [
          {
            index: true,
            Component: ArticleArchivePage,
          },
          {
            path: '*',
            Component: ArticlePage,
            loader: cmsArticleLoader,
            handle: { hasOwnMainLandmark: true },
          },
        ],
      },
      {
        path: '*',
        Component: NotFound,
      },
    ],
  },
];

const browserRouter = createBrowserRouter(getAppRoutes());

export default browserRouter;
