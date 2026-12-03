import type { GraphQLHandlerMap } from '../graphql/mockGraphQL';

export type MockCmsPageOverrides = {
  id?: string;
  slug?: string;
  title?: string;
  uri?: string;
  lead?: string;
  content?: string;
  heroDescription?: string;
  breadcrumbs?: Array<{ title: string; uri: string }>;
};

export function createMockCmsPage(overrides: MockCmsPageOverrides = {}) {
  const title = overrides.title ?? 'Tili';
  const slug = overrides.slug ?? 'profile';
  const uri = overrides.uri ?? `/${slug}/`;
  const breadcrumbs = overrides.breadcrumbs ?? [
    { title: 'Etusivu', uri: '/' },
    { title, uri },
  ];

  return {
    id: overrides.id ?? `cG9zdDptb2Nr-${slug}`,
    content: overrides.content ?? '',
    slug,
    title,
    uri,
    link: `https://kukkuu.content.api.hel.fi${uri}`,
    lead: overrides.lead ?? '',
    seo: {
      title: `${title} - Kulttuurin kummilapset`,
      description: overrides.lead ?? '',
      openGraphTitle: title,
      openGraphDescription: overrides.lead ?? '',
      openGraphType: 'website',
      twitterTitle: title,
      twitterDescription: overrides.lead ?? '',
      canonicalUrl: '',
      socialImage: null,
      __typename: 'SEO',
    },
    hero: {
      background_color: '',
      background_image_url: '',
      description: overrides.heroDescription ?? '',
      link: {
        target: null,
        title: null,
        url: null,
        __typename: 'Link',
      },
      title: '',
      wave_motif: '',
      __typename: 'Hero',
    },
    language: {
      code: 'FI',
      id: 'TGFuZ3VhZ2U6Zmk=',
      locale: 'fi',
      name: 'Suomi',
      slug: 'fi',
      __typename: 'Language',
    },
    translations: [],
    featuredImage: null,
    breadcrumbs: breadcrumbs.map((item) => ({
      ...item,
      __typename: 'Breadcrumb',
    })),
    sidebar: [],
    modules: [],
    children: {
      nodes: [],
      __typename: 'HierarchicalContentNodeToContentNodeChildrenConnection',
    },
    __typename: 'Page',
  };
}

export function createCmsPageMocks(
  overrides: MockCmsPageOverrides = {}
): GraphQLHandlerMap {
  const page = createMockCmsPage(overrides);

  return {
    page: {
      data: {
        page,
      },
    },
    pageByTemplate: {
      data: {
        pageByTemplate: page,
      },
    },
  };
}
