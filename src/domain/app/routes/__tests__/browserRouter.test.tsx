import { type LoaderFunctionArgs, matchRoutes } from 'react-router';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  ArticleDocument,
  PageDocument,
} from '@city-of-helsinki/react-helsinki-headless-cms/apollo';

import ArticleArchivePage from '../../../article/ArticleArchivePage';
import ArticlePage from '../../../article/ArticlePage';
import NotFound from '../../notFound/NotFound';
import LegacyCmsPageRedirect from '../LegacyCmsPageRedirect';
import { LEGACY_CMS_PAGE_SLUGS } from '../legacyCmsRedirectRoutes';
import headlessCmsClient from '../../../headlessCms/client';
import {
  cmsArticleLoader,
  cmsPageLoader,
  getAppRoutes,
  localeRedirectLoader,
} from '../browserRouter';

describe('browserRouter loaders', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  afterEach(() => {
    vi.unstubAllEnvs();
  });

  describe('cmsPageLoader', () => {
    it('preloads CMS page using PageDocument into Apollo Client cache', async () => {
      const mockResult = { data: { page: { id: 'page-1', title: 'Tietoa meistä' } } };
      const querySpy = vi
        .spyOn(headlessCmsClient, 'query')
        .mockResolvedValueOnce(mockResult as never);

      const request = new Request('https://kukkuu.fi/fi/pages/tietoa-meista');
      const result = await cmsPageLoader({
        request,
      } as unknown as LoaderFunctionArgs);

      expect(querySpy).toHaveBeenCalledTimes(1);
      expect(querySpy).toHaveBeenCalledWith({
        query: PageDocument,
        variables: { id: '/fi/pages/tietoa-meista' },
        fetchPolicy: 'cache-first',
      });
      expect(result).toBe(mockResult);
    });

    it('returns null and does not throw when headlessCmsClient.query fails', async () => {
      vi.spyOn(headlessCmsClient, 'query').mockRejectedValueOnce(
        new Error('Network failure')
      );

      const request = new Request('https://kukkuu.fi/fi/pages/nonexistent');
      const result = await cmsPageLoader({
        request,
      } as unknown as LoaderFunctionArgs);

      expect(result).toBeNull();
    });

    it('returns null and does not throw when request.url is invalid', async () => {
      const result = await cmsPageLoader({
        request: { url: 'not-a-valid-url' },
      } as unknown as LoaderFunctionArgs);

      expect(result).toBeNull();
    });

    it('returns null without querying CMS when pathname lacks a supported locale prefix', async () => {
      const querySpy = vi.spyOn(headlessCmsClient, 'query');

      const request = new Request(
        'https://kukkuu.fi/profile/child/child-1/event/ev-1'
      );
      const result = await cmsPageLoader({
        request,
      } as unknown as LoaderFunctionArgs);

      expect(querySpy).not.toHaveBeenCalled();
      expect(result).toBeNull();
    });
  });

  describe('localeRedirectLoader', () => {
    it('redirects unprefixed routes to the active locale prefix before rendering child routes', () => {
      const response = localeRedirectLoader({
        params: { locale: 'events' },
        request: new Request('https://kukkuu.fi/events?child=child-1'),
      } as unknown as LoaderFunctionArgs);

      expect(response).toBeInstanceOf(Response);
      expect((response as Response).status).toBe(302);
      expect((response as Response).headers.get('Location')).toBe(
        '/fi/events?child=child-1'
      );
    });

    it('returns null when the route already has a supported locale prefix', () => {
      const response = localeRedirectLoader({
        params: { locale: 'fi' },
        request: new Request('https://kukkuu.fi/fi/events?child=child-1'),
      } as unknown as LoaderFunctionArgs);

      expect(response).toBeNull();
    });

    it('redirects root path "/" with replace and preserves window.location.hash', () => {
      window.history.replaceState({}, '', '/#register');
      try {
        const response = localeRedirectLoader({
          params: {},
          request: new Request('https://kukkuu.fi/?child=child-1'),
        } as unknown as LoaderFunctionArgs);

        expect(response).toBeInstanceOf(Response);
        expect((response as Response).status).toBe(302);
        expect((response as Response).headers.get('X-Remix-Replace')).toBe(
          'true'
        );
        expect((response as Response).headers.get('Location')).toBe(
          '/fi/?child=child-1#register'
        );
      } finally {
        window.history.replaceState({}, '', '/');
      }
    });

    it('uses redirect (PUSH) for in-app navigation to "/" from another page', () => {
      window.history.replaceState({}, '', '/fi/events');
      try {
        const response = localeRedirectLoader({
          params: {},
          request: new Request('https://kukkuu.fi/'),
        } as unknown as LoaderFunctionArgs);

        expect(response).toBeInstanceOf(Response);
        expect((response as Response).headers.get('X-Remix-Replace')).toBeNull();
        expect((response as Response).headers.get('Location')).toBe('/fi/');
      } finally {
        window.history.replaceState({}, '', '/');
      }
    });

    it('uses replace for initial unprefixed loads and redirect (PUSH) for in-app unprefixed navigations', () => {
      window.history.replaceState({}, '', '/events#results');
      try {
        const initialLoadResponse = localeRedirectLoader({
          params: { locale: 'events' },
          request: new Request('https://kukkuu.fi/events?child=child-1'),
        } as unknown as LoaderFunctionArgs);

        expect(initialLoadResponse).toBeInstanceOf(Response);
        expect(
          (initialLoadResponse as Response).headers.get('X-Remix-Replace')
        ).toBe('true');
        expect((initialLoadResponse as Response).headers.get('Location')).toBe(
          '/fi/events?child=child-1#results'
        );

        const inAppNavResponse = localeRedirectLoader({
          params: { locale: 'profile' },
          request: new Request('https://kukkuu.fi/profile/child/1'),
        } as unknown as LoaderFunctionArgs);

        expect(inAppNavResponse).toBeInstanceOf(Response);
        expect(
          (inAppNavResponse as Response).headers.get('X-Remix-Replace')
        ).toBeNull();
        expect((inAppNavResponse as Response).headers.get('Location')).toBe(
          '/fi/profile/child/1'
        );
      } finally {
        window.history.replaceState({}, '', '/');
      }
    });
  });

  describe('getAppRoutes', () => {
    it('reuses localeRedirectLoader on root "/" and skips revalidation on same-locale navigations', () => {
      const routes = getAppRoutes();
      const rootRoute = routes.find((r) => r.path === '/');
      const localeRoute = routes.find((r) => r.path === '/:locale/*');

      expect(rootRoute?.loader).toBe(localeRedirectLoader);
      expect(localeRoute?.loader).toBe(localeRedirectLoader);
      expect(
        localeRoute?.shouldRevalidate?.({
          currentParams: { locale: 'fi' },
          nextParams: { locale: 'fi' },
        } as never)
      ).toBe(false);
      expect(
        localeRoute?.shouldRevalidate?.({
          currentParams: { locale: 'fi' },
          nextParams: { locale: 'events' },
        } as never)
      ).toBe(true);
    });
  });

  describe('cmsArticleLoader', () => {
    it('preloads CMS article using ArticleDocument into Apollo Client cache', async () => {
      const mockResult = { data: { post: { id: 'post-1', title: 'Uusi artikkeli' } } };
      const querySpy = vi
        .spyOn(headlessCmsClient, 'query')
        .mockResolvedValueOnce(mockResult as never);

      const request = new Request('https://kukkuu.fi/fi/articles/uusi-artikkeli');
      const result = await cmsArticleLoader({
        request,
      } as unknown as LoaderFunctionArgs);

      expect(querySpy).toHaveBeenCalledTimes(1);
      expect(querySpy).toHaveBeenCalledWith({
        query: ArticleDocument,
        variables: { id: '/fi/uusi-artikkeli' },
        fetchPolicy: 'cache-first',
      });
      expect(result).toBe(mockResult);
    });

    it('preloads CMS article with trailing slash correctly', async () => {
      const mockResult = { data: { post: { id: 'post-1', title: 'Uusi artikkeli' } } };
      const querySpy = vi
        .spyOn(headlessCmsClient, 'query')
        .mockResolvedValueOnce(mockResult as never);

      const request = new Request('https://kukkuu.fi/fi/articles/uusi-artikkeli/');
      const result = await cmsArticleLoader({
        request,
      } as unknown as LoaderFunctionArgs);

      expect(querySpy).toHaveBeenCalledWith({
        query: ArticleDocument,
        variables: { id: '/fi/uusi-artikkeli' },
        fetchPolicy: 'cache-first',
      });
      expect(result).toBe(mockResult);
    });

    it('returns null and does not throw when request.url is invalid', async () => {
      const result = await cmsArticleLoader({
        request: { url: 'not-a-valid-url' },
      } as unknown as LoaderFunctionArgs);

      expect(result).toBeNull();
    });

    it('returns null if route does not resolve to an article URI', async () => {
      const querySpy = vi.spyOn(headlessCmsClient, 'query');

      const request = new Request('https://kukkuu.fi/fi/articles');
      const result = await cmsArticleLoader({
        request,
      } as unknown as LoaderFunctionArgs);

      expect(result).toBeNull();
      expect(querySpy).not.toHaveBeenCalled();
    });

    it('returns null and does not throw when headlessCmsClient.query fails', async () => {
      vi.spyOn(headlessCmsClient, 'query').mockRejectedValueOnce(
        new Error('Article not found')
      );

      const request = new Request('https://kukkuu.fi/fi/articles/virheellinen');
      const result = await cmsArticleLoader({
        request,
      } as unknown as LoaderFunctionArgs);

      expect(result).toBeNull();
    });
  });

  describe('route loader assignments', () => {
    it('assigns loaders to CMS pages and articles, while catch-all renders NotFound without loader', () => {
      const routes = getAppRoutes();
      const pageMatches = matchRoutes(routes, '/fi/pages/tietoa-meista');
      const articleMatches = matchRoutes(routes, '/fi/articles/artikkeli');
      const catchAllMatches = matchRoutes(routes, '/fi/tuntematon-cms-sivu');

      expect(pageMatches?.at(-1)?.route.loader).toBe(cmsPageLoader);
      expect(articleMatches?.at(-1)?.route.loader).toBe(cmsArticleLoader);
      expect(catchAllMatches?.at(-1)?.route.Component).toBe(NotFound);
      expect(catchAllMatches?.at(-1)?.route.loader).toBeUndefined();
    });
  });

  describe('legacy CMS page redirects', () => {
    it.each(LEGACY_CMS_PAGE_SLUGS)(
      'matches legacy CMS page slug "%s" with LegacyCmsPageRedirect component',
      (slug) => {
        const routes = getAppRoutes();
        const matches = matchRoutes(routes, `/fi/${slug}`);
        expect(matches?.at(-1)?.route.Component).toBe(LegacyCmsPageRedirect);
      }
    );
  });
});

describe('browserRouter articles route', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('resolves default /articles prefix to ArticlePage and ArticleArchivePage', () => {
    const routes = getAppRoutes();
    const archiveMatches = matchRoutes(routes, '/fi/articles');
    const articleMatches = matchRoutes(routes, '/fi/articles/test-article');

    expect(archiveMatches?.at(-1)?.route.Component).toBe(ArticleArchivePage);
    expect(articleMatches?.at(-1)?.route.Component).toBe(ArticlePage);
  });

  it('resolves configured custom prefix to ArticlePage and ArticleArchivePage', () => {
    vi.stubEnv('VITE_CMS_ARTICLES_CONTEXT_PATH', '/tarinat');

    const routes = getAppRoutes();
    const archiveMatches = matchRoutes(routes, '/fi/tarinat');
    const articleMatches = matchRoutes(routes, '/fi/tarinat/oma-tarina');

    expect(archiveMatches?.at(-1)?.route.Component).toBe(ArticleArchivePage);
    expect(articleMatches?.at(-1)?.route.Component).toBe(ArticlePage);
  });
});
