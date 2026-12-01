import React from 'react';
import { useTranslation } from 'react-i18next';
import { ContentContainer } from '@city-of-helsinki/react-helsinki-headless-cms';

import {
  HeroImageSkeleton,
  SkeletonLine,
  SkeletonText,
} from '../../../common/components/skeleton/CmsSkeleton';
import styles from './eventDetailsPage.module.scss';

/**
 * Accessible page-level skeleton mirroring `EventDetailsPage` (breadcrumbs, hero,
 * main content, and info sidebar) while `eventQuery` is loading on a cold visit.
 */
export const EventDetailsSkeleton: React.FC = () => {
  const { t } = useTranslation();

  return (
    <>
      <output className="visually-hidden">{t('common.loading')}</output>
      <div
        aria-busy="true"
        className={styles.eventDetailsPage}
        data-testid="event-details-skeleton"
      >
        <div aria-hidden="true">
        <div className={styles.breadcrumbsWrapper}>
          <div className={styles.breadcrumbs}>
            <SkeletonLine width="16rem" height="1.25rem" />
          </div>
        </div>

        <div className={styles.skeletonHero}>
          <ContentContainer className={styles.skeletonHeroContainer}>
            <div className={styles.skeletonHeroGrid}>
              <div className={styles.skeletonHeroImageWrapper}>
                <HeroImageSkeleton className={styles.skeletonHeroImage} />
              </div>
              <div className={styles.skeletonHeroContent}>
                <SkeletonText
                  titleWidth="80%"
                  titleHeight="2.5rem"
                  lines={3}
                  lineWidths={['95%', '85%', '60%']}
                  lineHeight="1.25rem"
                />
                <SkeletonLine width="14rem" height="3.5rem" />
              </div>
            </div>
          </ContentContainer>
        </div>

        <ContentContainer className={styles.skeletonBodyContainer}>
          <div className={styles.skeletonBodyGrid}>
            <div className={styles.skeletonMainContent}>
              <SkeletonText
                titleWidth="45%"
                titleHeight="1.75rem"
                lines={4}
                lineWidths={['100%', '95%', '90%', '70%']}
                lineHeight="1.25rem"
              />
            </div>
            <div className={styles.skeletonSidebar}>
              <SkeletonText
                titleWidth="60%"
                titleHeight="1.5rem"
                lines={4}
                lineWidths={['85%', '75%', '80%', '65%']}
                lineHeight="1.125rem"
              />
            </div>
          </div>
        </ContentContainer>
        </div>
      </div>
    </>
  );
};

export default EventDetailsSkeleton;
