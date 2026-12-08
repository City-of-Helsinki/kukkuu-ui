import type React from 'react';
import type {
  ArticleType,
  Collection,
  PageContentProps,
  PageType,
} from '@city-of-helsinki/react-helsinki-headless-cms';

// Upstream react-helsinki-headless-cms@3.0.3 forwards `collections()` directly to
// PageContentLayout (whose `collections` prop is `React.ReactNode`), so returning
// `null` to suppress the empty-array koros wave works at runtime, even though
// PageContentProps omits `| null` on the callback return type.
declare module '@city-of-helsinki/react-helsinki-headless-cms' {
  export function PageContent(
    props: Omit<PageContentProps, 'collections'> & {
      collections?:
        | PageContentProps['collections']
        | ((
            page: PageType | ArticleType
          ) => React.ReactElement<typeof Collection>[] | null);
    }
  ): React.JSX.Element;
}
