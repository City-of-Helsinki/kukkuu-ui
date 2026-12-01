import React from 'react';
import { useTranslation } from 'react-i18next';

import {
  SkeletonLine,
  SkeletonText,
} from '../../../common/components/skeleton/CmsSkeleton';
import styles from './childEventsSearch.module.scss';

export type EventSearchResultsSkeletonProps = {
  /** Number of placeholder event cards to render. Defaults to 3. */
  cardCount?: number;
  /** Whether to render a visually hidden loading `<output>` status. Defaults to true. */
  announceLoading?: boolean;
};

/**
 * Skeleton placeholder displayed inside the results section while search results are loading.
 * Mirrors the minimum mandatory geometry of `EventSearchCard` across desktop and mobile
 * viewports to minimize Cumulative Layout Shift (CLS).
 */
export const EventSearchResultsSkeleton: React.FC<
  EventSearchResultsSkeletonProps
> = ({ cardCount = 3, announceLoading = true }) => {
  const { t } = useTranslation();
  const cardIds = Array.from(
    { length: cardCount },
    (_, i) => `skeleton-card-${i + 1}`
  );

  return (
    <div data-testid="event-search-results-skeleton">
      {announceLoading && (
        <output className="visually-hidden">{t('common.loading')}</output>
      )}
      <div aria-hidden="true">
        <div className={styles.resultsHeader}>
          <SkeletonText
            titleWidth="14rem"
            lineWidths={['18rem']}
            lineHeight="1.5rem"
          />
        </div>
        <div className={styles.occurrenceList}>
          {cardIds.map((cardId) => (
            <div key={cardId} className={styles.resultsSkeletonCard}>
              <div className={styles.resultsSkeletonImage} />
              <div className={styles.resultsSkeletonContent}>
                <SkeletonText
                  titleWidth="65%"
                  titleHeight="1.875rem"
                  lines={1}
                  lineWidths={['85%']}
                  lineHeight="1.25rem"
                />
                <div className={styles.resultsSkeletonMeta}>
                  <SkeletonLine width="14rem" height="1.25rem" />
                  <SkeletonLine width="16rem" height="1.25rem" />
                  <SkeletonLine width="12rem" height="1.25rem" />
                </div>
                <div className={styles.resultsSkeletonTags}>
                  <SkeletonLine
                    width="7rem"
                    height="1.75rem"
                    className={styles.resultsSkeletonPill}
                  />
                  <SkeletonLine
                    width="8.5rem"
                    height="1.75rem"
                    className={styles.resultsSkeletonPill}
                  />
                  <SkeletonLine
                    width="7.5rem"
                    height="1.75rem"
                    className={styles.resultsSkeletonPill}
                  />
                </div>
                <SkeletonLine width="100%" height="3.5rem" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EventSearchResultsSkeleton;
