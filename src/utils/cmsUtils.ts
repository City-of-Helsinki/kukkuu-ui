import {
  getTextFromHtml,
  ModuleItemTypeEnum,
  type ArticleType,
  type PageType,
} from '@city-of-helsinki/react-helsinki-headless-cms';

import AppConfig from '../domain/app/AppConfig';

/**
 * Strips language locale prefix (/fi, /sv, /en) from the beginning of a URI.
 *
 * @param uri - The raw URI string.
 * @returns URI without leading locale prefix.
 */
export const stripLocaleFromUri = (uri: string): string => {
  return uri.replace(/^\/(en|sv|fi)(?![a-z0-9])/i, '');
};

/**
 * Remove a single slash from given path's beginning and from its end.
 * @param path
 * @returns Input path with single slash, if present, removed from its beginning
 * and similarly from its end.
 * */
export const removeSurroundingSlashes = (path: string) => {
  return path.replace(/(^\/|\/$)/g, '');
};

/**
 * Normalizes a CMS URI by decoding URI components and removing locale prefix and surrounding slashes.
 *
 * @param uri - The raw CMS URI.
 * @returns Normalized CMS URI slug.
 */
export const normalizeCmsUri = (uri: string) => {
  return decodeURIComponent(removeSurroundingSlashes(stripLocaleFromUri(uri)));
};

const LOCALE_PREFIX_REGEX = /^\/(en|sv|fi)(?:\/(.*)|$)/i;

/**
 * Removes all leading and trailing `/` characters from a string in linear time.
 *
 * @param value - Input path or slug.
 * @returns Trimmed string without leading or trailing slashes.
 */
export const trimSlashes = (value: string): string => {
  let start = 0;
  let end = value.length;
  while (start < end && value[start] === '/') {
    start += 1;
  }
  while (end > start && value[end - 1] === '/') {
    end -= 1;
  }
  return value.slice(start, end);
};

/**
 * Normalizes a CMS URI while preserving an explicit locale prefix or
 * prefixing `fallbackLocale` when no locale prefix is present.
 *
 * @param uri - The raw CMS URI or slug.
 * @param fallbackLocale - Active UI locale to prefix when `uri` is unlocalized.
 * @returns Normalized, locale-prefixed CMS URI.
 */
export const localizeCmsUri = (uri: string, fallbackLocale: string): string => {
  // e.g. uri = " /en/search/ " -> trimmed = "/en/search/"
  const trimmed = uri.trim();
  if (!trimmed) {
    return '';
  }
  // Strip surrounding slashes: "/en/search/" -> "en/search"
  const clean = trimSlashes(trimmed);
  if (!clean) {
    return `/${fallbackLocale}`;
  }
  const localeMatch = LOCALE_PREFIX_REGEX.exec(`/${clean}`);
  if (localeMatch) {
    // e.g. "/EN/pages/about/" -> locale = "en", rest = "pages/about" -> "/en/pages/about"
    const locale = localeMatch[1].toLowerCase();
    const rest = trimSlashes(localeMatch[2] ?? '');
    return rest ? `/${locale}/${rest}` : `/${locale}`;
  }
  // No locale in uri: e.g. "/search" with fallbackLocale = "en" -> "/en/search"
  return `/${fallbackLocale}/${clean}`;
};

/**
 * Replaces HTML entity `&#x2d;` with a standard dash `-`.
 *
 * @param str - The raw string.
 * @returns String with dashes unescaped.
 */
export const unescapeDash = (str?: string | null): string => {
  if (!str) {
    return str ?? '';
  }
  return str.replace(/&#x2d;/g, '-');
};

/**
 * Resolves the display title for a CMS page or article, prioritizing hero title over page title.
 *
 * @param page - The CMS page or article.
 * @returns Trimmed title string or empty string.
 */
export const getCmsPageTitle = (
  page?: PageType | ArticleType | null
): string => {
  if (!page) {
    return '';
  }
  if ('hero' in page && page.hero?.title?.trim()) {
    return page.hero.title.trim();
  }
  return page.title?.trim() || '';
};

/**
 * Resolves the description for a CMS page or article, converted to plain text.
 * Prioritizes hero description, then lead, then page content.
 *
 * @param page - The CMS page or article.
 * @returns Plain-text description or empty string.
 */
export const getCmsPageDescription = (
  page?: PageType | ArticleType | null
): string => {
  if (!page) {
    return '';
  }
  if ('hero' in page && page.hero?.description?.trim()) {
    return getTextFromHtml(page.hero.description).trim();
  }
  if ('lead' in page && page.lead?.trim()) {
    return getTextFromHtml(page.lead).trim();
  }
  if (page.content?.trim()) {
    return getTextFromHtml(page.content).trim();
  }
  return '';
};

/**
 * Determines whether a CMS page or article contains collection modules.
 * Used to suppress empty collection rendering that creates stray Koros wave decorations.
 *
 * @param page - The CMS page or article.
 * @returns True if at least one collection module is present.
 */
export const hasCmsCollections = (
  page?: PageType | ArticleType | null
): boolean => {
  return Boolean(
    page?.modules?.some((m) =>
      Boolean(
        m &&
          [
            'LayoutCollection',
            'EventSearch',
            'EventSelected',
            'EventSearchCarousel',
            'EventSelectedCarousel',
            'LocationsSelected',
            'LocationsSelectedCarousel',
          ].includes(m.__typename ?? '')
      )
    )
  );
};

/**
 * Extracts the primary image URL and metadata from a CMS page or article.
 *
 * @param page - The CMS page or article.
 * @returns Image URL, alt text, and photographer name.
 */
export const getCmsPageImage = (
  page?: PageType | ArticleType | null
): {
  url: string;
  altText: string;
  photographerName: string;
} => {
  const featuredNode = page?.featuredImage?.node;
  const heroBgUrl =
    page && 'hero' in page ? page.hero?.background_image_url : '';
  return {
    url:
      featuredNode?.large ||
      featuredNode?.mediaItemUrl ||
      heroBgUrl ||
      '',
    altText: featuredNode?.altText || '',
    photographerName: featuredNode?.photographerName || '',
  };
};

/**
 * Resolves the CMS URI for a dynamic page route.
 * Ensures the configured CMS pages context path (e.g. '/pages') is handled cleanly.
 */
export const withCmsPagesContextPath = (uri: string): string => {
  const stripped = stripLocaleFromUri(uri);
  const contextPath = AppConfig.cmsPagesContextPath;
  if (!stripped || stripped === '/') {
    return uri;
  }
  const isPrefixed =
    contextPath &&
    (stripped === contextPath || stripped.startsWith(`${contextPath}/`));
  if (isPrefixed) {
    return uri;
  }
  const localeMatch = uri.match(/^\/(en|sv|fi)(?![a-z0-9])/i);
  const localePrefix = localeMatch ? localeMatch[0] : '';
  const normalizedSlug = stripped.startsWith('/') ? stripped : `/${stripped}`;
  return `${localePrefix}${contextPath}${normalizedSlug}`;
};

/**
 * Returns origins considered internal to the application and CMS.
 *
 * @returns Array of internal origin URL strings.
 */
export const getInternalHrefOrigins = (): string[] => [
  new URL(AppConfig.origin).origin,
  new URL(AppConfig.apiUrl).origin,
  new URL(AppConfig.cmsUri).origin,
];

/**
 * Resolves an internal CMS or application link into a localized routed path.
 *
 * Strips internal origins, handles search and profile redirects to `/events` and `/profile`,
 * formats article links with configured article prefix, and ensures target locale.
 *
 * @param link - The raw target link.
 * @param type - The module item type (e.g. Article).
 * @param language - Fallback language code.
 * @returns Resolved application route path.
 */
export const getRoutedInternalHref = (
  link?: string | null,
  type?: ModuleItemTypeEnum,
  language = 'fi'
): string => {
  if (!link) {
    return '#';
  }
  let uri = link;
  const origins = getInternalHrefOrigins();
  try {
    const parsedUrl = new URL(uri);
    if (origins.includes(parsedUrl.origin)) {
      uri = `${parsedUrl.pathname}${parsedUrl.search}${parsedUrl.hash}`;
    }
  } catch {
    // Relative URI — keep as-is
  }
  if (!uri.startsWith('/')) {
    return uri;
  }

  const localeMatch = /^\/(fi|sv|en)(\/.*|$)/i.exec(uri);
  const targetLocale = localeMatch
    ? localeMatch[1].toLowerCase()
    : language;
  const strippedUri = stripLocaleFromUri(uri).replace(/\/$/, '');

  if (
    strippedUri === AppConfig.cmsSearchContextPath ||
    strippedUri === '/events'
  ) {
    return `/${targetLocale}/events`;
  }

  if (
    strippedUri === AppConfig.cmsProfileContextPath ||
    strippedUri === '/profile'
  ) {
    return `/${targetLocale}/profile`;
  }

  if (type === ModuleItemTypeEnum.Article) {
    const articlesPrefix = AppConfig.cmsArticlesContextPath.replace(
      /\/$/,
      ''
    );
    const rawSlug = strippedUri.startsWith(`${articlesPrefix}/`)
      ? strippedUri.slice(articlesPrefix.length)
      : strippedUri;
    const articleSlug = rawSlug.replace(/^\/+|\/+$/g, '');
    return articleSlug
      ? `/${targetLocale}${articlesPrefix}/${articleSlug}`
      : `/${targetLocale}${articlesPrefix}`;
  }

  if (localeMatch) {
    return uri;
  }

  return `/${targetLocale}${strippedUri}`;
};

/**
 * Checks whether a pathname points to a dynamic CMS page under `AppConfig.cmsPagesContextPath` (e.g. `/fi/pages/...`).
 *
 * @param pathname - The pathname to check.
 * @returns `true` if the path is under the configured CMS pages context path.
 */
export const isCmsPagePath = (pathname: string): boolean => {
  const pagesPrefix = AppConfig.cmsPagesContextPath.replace(/\/$/, '');
  const stripped = stripLocaleFromUri(pathname).replace(/\/$/, '');
  return Boolean(pagesPrefix && stripped.startsWith(`${pagesPrefix}/`));
};

/**
 * Checks whether a pathname points to an individual CMS article under `AppConfig.cmsArticlesContextPath`
 * (e.g. `/fi/articles/...`).
 *
 * @param pathname - The pathname to check.
 * @returns `true` if the path resolves to a CMS article URI.
 */
export const isCmsArticlePath = (pathname: string): boolean => {
  return Boolean(getArticleUriFromPathname(pathname));
};

/**
 * Extracts the localized CMS article URI from the current pathname.
 *
 * Compares the stripped pathname against the configured articles context path
 * prefix and extracts the trailing article slug.
 *
 * @param pathname - The browser pathname.
 * @returns Localized CMS article URI, or an empty string if not an article route.
 */
export const getArticleUriFromPathname = (pathname: string): string => {
  const articlesPrefix = AppConfig.cmsArticlesContextPath.replace(/\/$/, '');
  const strippedLocale = stripLocaleFromUri(pathname);
  if (
    articlesPrefix &&
    (strippedLocale === articlesPrefix ||
      strippedLocale.startsWith(`${articlesPrefix}/`))
  ) {
    const slug = strippedLocale
      .slice(articlesPrefix.length)
      .replace(/^\/+|\/+$/g, '');
    if (!slug) {
      return '';
    }
    const localeMatch = /^\/(fi|sv|en)(\/.*|$)/i.exec(pathname);
    const localePrefix = localeMatch ? `/${localeMatch[1].toLowerCase()}` : '';
    return `${localePrefix}/${slug}`;
  }
  return '';
};

