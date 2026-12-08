import {
  getBreadcrumbsFromPage,
  type ArticleType,
  type PageType,
} from '@city-of-helsinki/react-helsinki-headless-cms';
import type { BreadcrumbListItem } from 'hds-react';

import getPathname from '../../common/route/utils/getPathname';
import { SUPPORT_LANGUAGES } from '../../common/translation/TranslationConstants';
import {
  removeSurroundingSlashes,
  stripLocaleFromUri,
} from '../../utils/cmsUtils';
import AppConfig from '../app/AppConfig';

export const getExcludedBreadcrumbPaths = (): string[] => {
  const basePaths = [AppConfig.cmsPagesContextPath];
  const locales = Object.values(SUPPORT_LANGUAGES);
  return [
    ...basePaths,
    ...basePaths.flatMap((pathname) =>
      locales.map((lang) => `/${lang}${pathname}`)
    ),
  ];
};

export const getFilteredBreadcrumbs = (
  breadcrumbs: BreadcrumbListItem[],
  excludedPaths: string[] = getExcludedBreadcrumbPaths()
): BreadcrumbListItem[] => {
  const normalizedExcluded = new Set(
    excludedPaths.map((p) => p.replace(/\/$/, ''))
  );
  return breadcrumbs.filter((breadcrumb) => {
    if (!breadcrumb.path) {
      return true;
    }
    const cleanPath = breadcrumb.path.replace(/\/$/, '');
    return !normalizedExcluded.has(cleanPath);
  });
};

export const mapCmsBreadcrumbPath = (
  rawPath: string,
  locale: string
): string => {
  if (!rawPath) {
    return getPathname('/', locale);
  }
  const stripped = stripLocaleFromUri(rawPath).replace(/\/$/, '');
  if (!stripped || stripped === '/') {
    return getPathname('/', locale);
  }
  if (stripped === AppConfig.cmsSearchContextPath) {
    return getPathname('/events', locale);
  }
  return getPathname(stripped, locale);
};

export type GetCmsBreadcrumbsOptions = {
  locale: string;
  fallbackBreadcrumbs?: BreadcrumbListItem[];
  middleBreadcrumbs?: BreadcrumbListItem[];
  disableLastLink?: boolean;
};

/**
 * Extracts, filters, and localizes breadcrumbs from a CMS page or article.
 * Falls back to `fallbackBreadcrumbs` when CMS breadcrumbs are not available,
 * and ensures intermediate breadcrumbs (e.g. article archive) are preserved.
 */
export const getCmsBreadcrumbs = (
  page: PageType | ArticleType | null | undefined,
  {
    locale,
    fallbackBreadcrumbs = [],
    middleBreadcrumbs,
    disableLastLink = true,
  }: GetCmsBreadcrumbsOptions
): BreadcrumbListItem[] => {
  if (!page?.breadcrumbs || page.breadcrumbs.length === 0) {
    return fallbackBreadcrumbs;
  }

  const rawBreadcrumbs = getBreadcrumbsFromPage(page) ?? [];
  const filtered = getFilteredBreadcrumbs(rawBreadcrumbs);

  if (filtered.length === 0) {
    return fallbackBreadcrumbs;
  }

  const pageUriNorm = removeSurroundingSlashes(
    stripLocaleFromUri(page.uri ?? '')
  );
  const lastBreadcrumb = filtered.at(-1);
  const lastPathNorm = removeSurroundingSlashes(
    stripLocaleFromUri(lastBreadcrumb?.path ?? '')
  );

  const items = [...filtered];
  if (
    page.title &&
    lastBreadcrumb &&
    lastPathNorm !== pageUriNorm &&
    lastBreadcrumb.title !== page.title
  ) {
    items.push({
      title: page.title,
      path: page.uri ?? null,
    });
  }

  if (middleBreadcrumbs && middleBreadcrumbs.length > 0) {
    const existingPaths = new Set(
      items.map((i) =>
        i.path ? removeSurroundingSlashes(stripLocaleFromUri(i.path)) : ''
      )
    );
    const missingMiddle = middleBreadcrumbs.filter((m) => {
      const norm = m.path
        ? removeSurroundingSlashes(stripLocaleFromUri(m.path))
        : '';
      return norm && !existingPaths.has(norm);
    });
    if (missingMiddle.length > 0 && items.length > 0) {
      items.splice(1, 0, ...missingMiddle);
    }
  }

  return items.map((item, index) => {
    const isLast = index === items.length - 1;
    let resolvedPath: string | null = null;
    if (!(isLast && disableLastLink) && item.path) {
      resolvedPath = mapCmsBreadcrumbPath(item.path, locale);
    }
    return {
      title: item.title ?? '',
      path: resolvedPath,
    };
  });
};

export {
  default as useCmsBreadcrumbs,
  type UseCmsBreadcrumbsOptions,
} from './useCmsBreadcrumbs';

