import { describe, expect, it, vi } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import { ApolloClient, InMemoryCache } from '@apollo/client';
import { MockLink } from '@apollo/client/testing';
import {
  ConfigProvider as RHHCConfigProvider,
  LanguageCodeFilterEnum,
  TemplateEnum,
  useConfig,
} from '@city-of-helsinki/react-helsinki-headless-cms';
import {
  ArticleDocument,
  CategoriesDocument,
  PageByTemplateDocument,
  PostsDocument,
} from '@city-of-helsinki/react-helsinki-headless-cms/apollo';

import { customRender as render } from '../../../common/test/customRender';
import { fakeArticle, fakePostsConnection } from '../../../utils/cmsMockDataUtils';
import ArticlePage from '../ArticlePage';

describe('<ArticlePage />', () => {
  it('fetches and renders single CMS article by stripped article slug', async () => {
    window.history.pushState({}, '', '/fi/articles/ensimmainen-artikkeli');

    const article = fakeArticle({
      id: 'post-1',
      title: 'Ensimmäinen artikkeli',
      date: '2026-05-01T10:00:00',
      lead: 'Artikkelin ingressi',
      content: '<p>Artikkelin leipäteksti</p>',
      slug: 'ensimmainen-artikkeli',
      uri: '/fi/ensimmainen-artikkeli/',
      breadcrumbs: [
        {
          title: 'Etusivu',
          uri: '/fi/',
          __typename: 'Breadcrumb',
        },
        {
          title: 'Ensimmäinen artikkeli',
          uri: '/fi/ensimmainen-artikkeli/',
          __typename: 'Breadcrumb',
        },
      ],
    });

    render(<ArticlePage />, [
      {
        request: {
          query: ArticleDocument,
          variables: { id: '/fi/ensimmainen-artikkeli' },
        },
        result: {
          data: {
            post: article,
          },
        },
      },
      {
        request: {
          query: CategoriesDocument,
          variables: {
            first: 20,
            language: LanguageCodeFilterEnum.Fi,
          },
        },
        result: {
          data: {
            categories: {
              __typename: 'RootQueryToCategoryConnection',
              nodes: [],
            },
          },
        },
      },
    ]);

    await waitFor(() => {
      expect(
        screen.getByRole('heading', { level: 1, name: 'Ensimmäinen artikkeli' })
      ).toBeInTheDocument();
    });
    expect(screen.getByText('Artikkelin leipäteksti')).toBeInTheDocument();

    // Verify middle breadcrumbs link to article archive
    expect(screen.getAllByRole('link', { name: 'Artikkelit' })[0]).toBeInTheDocument();

    await waitFor(() => {
      expect(document.title).toContain(article.seo?.title);
    });
  });

  it('falls back to article title and lead in PageMeta when SEO fields are empty', async () => {
    window.history.pushState({}, '', '/fi/articles/ilman-seo-tietoja');

    const article = fakeArticle({
      id: 'post-no-seo',
      title: 'Artikkeli ilman SEO-tietoja',
      lead: 'Ingressi ilman SEO-tietoja',
      content: '<p>Tekstiä</p>',
      slug: 'ilman-seo-tietoja',
      uri: '/fi/ilman-seo-tietoja/',
      seo: {
        __typename: 'SEO',
        title: '',
        description: '',
      },
    });

    render(<ArticlePage />, [
      {
        request: {
          query: ArticleDocument,
          variables: { id: '/fi/ilman-seo-tietoja' },
        },
        result: {
          data: {
            post: article,
          },
        },
      },
      {
        request: {
          query: CategoriesDocument,
          variables: {
            first: 20,
            language: LanguageCodeFilterEnum.Fi,
          },
        },
        result: {
          data: {
            categories: {
              __typename: 'RootQueryToCategoryConnection',
              nodes: [],
            },
          },
        },
      },
    ]);

    await waitFor(() => {
      expect(
        screen.getByRole('heading', {
          level: 1,
          name: 'Artikkeli ilman SEO-tietoja',
        })
      ).toBeInTheDocument();
    });
    await waitFor(() => {
      expect(document.title).toContain('Artikkeli ilman SEO-tietoja');
    });
  });

  it('renders ArticleArchivePage when accessing articles without a slug', async () => {
    window.history.pushState({}, '', '/fi/articles/');

    render(<ArticlePage />, [
      {
        request: {
          query: PostsDocument,
          variables: {
            first: 10,
            search: '',
            language: LanguageCodeFilterEnum.Fi,
            categories: [],
          },
        },
        result: {
          data: {
            posts: fakePostsConnection([]),
          },
        },
      },
      {
        request: {
          query: CategoriesDocument,
          variables: {
            first: 20,
            language: LanguageCodeFilterEnum.Fi,
          },
        },
        result: {
          data: {
            categories: {
              __typename: 'RootQueryToCategoryConnection',
              nodes: [],
            },
          },
        },
      },
    ]);

    await waitFor(() => {
      expect(
        screen.getByRole('heading', { level: 1, name: 'Ajankohtaista' })
      ).toBeInTheDocument();
    });
  });

  it('resolves categories beyond the first 20 when clicking an article tag', async () => {
    window.history.pushState({}, '', '/fi/articles/artikkeli-tagilla');

    const article = fakeArticle({
      id: 'post-tag-1',
      title: 'Artikkeli tagilla',
      slug: 'artikkeli-tagilla',
      uri: '/fi/artikkeli-tagilla/',
      categories: {
        __typename: 'PostToCategoryConnection',
        edges: [
          {
            __typename: 'PostToCategoryConnectionEdge',
            node: {
              id: 'cat-extra-id',
              name: 'Harvinainen kategoria',
              __typename: 'Category',
            },
          },
        ],
      },
    });

    render(<ArticlePage />, [
      {
        request: {
          query: ArticleDocument,
          variables: { id: '/fi/artikkeli-tagilla' },
        },
        result: {
          data: {
            post: article,
          },
        },
      },
      {
        request: {
          query: CategoriesDocument,
          variables: {
            first: 20,
            language: LanguageCodeFilterEnum.Fi,
          },
        },
        result: {
          data: {
            categories: {
              __typename: 'RootQueryToCategoryConnection',
              nodes: [],
            },
          },
        },
      },
      {
        request: {
          query: CategoriesDocument,
          variables: {
            first: 100,
            search: 'cat-extra-id',
            language: LanguageCodeFilterEnum.Fi,
          },
        },
        result: {
          data: {
            categories: {
              __typename: 'RootQueryToCategoryConnection',
              nodes: [
                {
                  id: 'cat-extra-id',
                  databaseId: 999,
                  name: 'Harvinainen kategoria',
                  slug: 'harvinainen-kategoria',
                  uri: '/fi/kategoriat/harvinainen-kategoria',
                  translations: [],
                  __typename: 'Category',
                },
              ],
            },
          },
        },
      },
      {
        request: {
          query: PostsDocument,
          variables: {
            first: 10,
            search: '',
            language: LanguageCodeFilterEnum.Fi,
            categories: ['999'],
          },
        },
        result: {
          data: {
            posts: fakePostsConnection([]),
          },
        },
      },
    ]);

    await waitFor(() => {
      expect(screen.getByText('Harvinainen kategoria')).toBeInTheDocument();
    });

    const tagButton = screen.getByRole('button', {
      name: 'Harvinainen kategoria',
    });
    tagButton.click();

    await waitFor(() => {
      expect(window.location.search).toContain('tags=999');
    });
  });

  it('queries categories using RHHC useConfig().apolloClient instead of the outer ApolloProvider client', async () => {
    window.history.pushState({}, '', '/fi/articles/artikkeli-erillisella-cms');

    const article = fakeArticle({
      id: 'post-tag-cms',
      title: 'Artikkeli erillisellä CMS-clientilla',
      slug: 'artikkeli-erillisella-cms',
      uri: '/fi/artikkeli-erillisella-cms/',
      categories: {
        __typename: 'PostToCategoryConnection',
        edges: [
          {
            __typename: 'PostToCategoryConnectionEdge',
            node: {
              id: 'cat-cms-only',
              name: 'CMS-kategoria',
              __typename: 'Category',
            },
          },
        ],
      },
    });

    const cmsClient = new ApolloClient({
      cache: new InMemoryCache(),
      link: new MockLink([
        {
          request: {
            query: ArticleDocument,
            variables: { id: '/fi/artikkeli-erillisella-cms' },
          },
          result: { data: { post: article } },
        },
        {
          request: {
            query: PageByTemplateDocument,
            variables: { template: TemplateEnum.PostsPage, language: 'fi' },
          },
          result: { data: { pageByTemplate: null } },
        },
        {
          request: {
            query: CategoriesDocument,
            variables: { first: 20, language: LanguageCodeFilterEnum.Fi },
          },
          result: {
            data: {
              categories: {
                __typename: 'RootQueryToCategoryConnection',
                nodes: [],
              },
            },
          },
        },
        {
          request: {
            query: CategoriesDocument,
            variables: {
              first: 100,
              search: 'cat-cms-only',
              language: LanguageCodeFilterEnum.Fi,
            },
          },
          result: {
            data: {
              categories: {
                __typename: 'RootQueryToCategoryConnection',
                nodes: [
                  {
                    id: 'cat-cms-only',
                    databaseId: 777,
                    name: 'CMS-kategoria',
                    slug: 'cms-kategoria',
                    uri: '/fi/kategoriat/cms-kategoria',
                    translations: [],
                    __typename: 'Category',
                  },
                ],
              },
            },
          },
        },
        {
          request: {
            query: PostsDocument,
            variables: {
              first: 10,
              search: '',
              language: LanguageCodeFilterEnum.Fi,
              categories: ['777'],
            },
          },
          result: { data: { posts: fakePostsConnection([]) } },
        },
      ]),
    });

    const cmsQuerySpy = vi.spyOn(cmsClient, 'query');

    const WithSeparateCmsClient = () => {
      const baseConfig = useConfig();
      return (
        <RHHCConfigProvider config={{ ...baseConfig, apolloClient: cmsClient }}>
          <ArticlePage />
        </RHHCConfigProvider>
      );
    };

    // Outer MockedProvider (Kukkuu API client) has NO CategoriesDocument mocks
    render(<WithSeparateCmsClient />, []);

    await waitFor(() => {
      expect(screen.getByText('CMS-kategoria')).toBeInTheDocument();
    });

    screen.getByRole('button', { name: 'CMS-kategoria' }).click();

    await waitFor(() => {
      expect(cmsQuerySpy).toHaveBeenCalledWith(
        expect.objectContaining({
          query: CategoriesDocument,
          variables: {
            first: 100,
            search: 'cat-cms-only',
            language: LanguageCodeFilterEnum.Fi,
          },
        })
      );
      expect(window.location.search).toContain('tags=777');
    });
  });

  it('renders error message when article query fails instead of not found', async () => {
    window.history.pushState({}, '', '/fi/articles/virheellinen-artikkeli');

    render(<ArticlePage />, [
      {
        request: {
          query: ArticleDocument,
          variables: { id: '/fi/virheellinen-artikkeli' },
        },
        error: new Error('Network error loading article'),
      },
      {
        request: {
          query: PageByTemplateDocument,
          variables: { template: TemplateEnum.PostsPage, language: 'fi' },
        },
        result: {
          data: {
            pageByTemplate: null,
          },
        },
      },
      {
        request: {
          query: CategoriesDocument,
          variables: {
            first: 20,
            language: LanguageCodeFilterEnum.Fi,
          },
        },
        result: {
          data: {
            categories: {
              __typename: 'RootQueryToCategoryConnection',
              nodes: [],
            },
          },
        },
      },
    ]);

    await waitFor(() => {
      expect(
        screen.getByText('Artikkelin lataaminen epäonnistui')
      ).toBeInTheDocument();
    });
    expect(screen.queryByText(/404/i)).not.toBeInTheDocument();
  });

  it('renders accessible skeleton loader while article is loading', async () => {
    window.history.pushState({}, '', '/fi/articles/latautuva-artikkeli');

    const delayedArticleMock = {
      request: {
        query: ArticleDocument,
        variables: { id: '/fi/latautuva-artikkeli' },
      },
      delay: 500,
      result: {
        data: {
          post: fakeArticle({
            id: 'post-delayed',
            title: 'Latautuva artikkeli',
            slug: 'latautuva-artikkeli',
            uri: '/fi/latautuva-artikkeli/',
          }),
        },
      },
    };

    render(<ArticlePage />, [
      delayedArticleMock,
      {
        request: {
          query: CategoriesDocument,
          variables: {
            first: 20,
            language: LanguageCodeFilterEnum.Fi,
          },
        },
        result: {
          data: {
            categories: {
              __typename: 'RootQueryToCategoryConnection',
              nodes: [],
            },
          },
        },
      },
    ]);

    const skeleton = screen.getByTestId('article-page-skeleton');
    expect(skeleton).toBeInTheDocument();
    expect(skeleton).toHaveAttribute('aria-busy', 'true');

    await waitFor(() => {
      expect(
        screen.getByRole('heading', { level: 1, name: 'Latautuva artikkeli' })
      ).toBeInTheDocument();
    });
    expect(
      screen.queryByTestId('article-page-skeleton')
    ).not.toBeInTheDocument();
  });
});
