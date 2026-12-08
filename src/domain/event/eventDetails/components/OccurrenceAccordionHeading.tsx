import React from 'react';
import { useTranslation } from 'react-i18next';
import classNames from 'classnames';

import { OccurrenceStatus } from '../occurrenceStatus';
import { OccurrenceStatusBadge } from './OccurrenceStatusBadge';
import { OccurrenceSpecialIcons } from './OccurrenceSpecialIcons';
import styles from './occurrenceAccordionHeading.module.scss';

export type OccurrenceAccordionHeadingProps = {
  formattedDate: string;
  formattedStartTime: string;
  status: OccurrenceStatus;
  isPast?: boolean;
  remainingCapacity?: number | null;
  accessibilities?: string[] | null;
  speechless?: boolean;
  className?: string;
};

/**
 * 2-line header for the mobile occurrence accordion item:
 * - Line 1: Date and start time formatted string
 * - Line 2: Status badge or remaining spots text (or "Event ended" for past occurrences),
 *   accompanied inline by special feature icons
 * - Line 3 (past enrolled only): Enrolled status badge beneath the ended text
 */
export const OccurrenceAccordionHeading: React.FC<
  OccurrenceAccordionHeadingProps
> = ({
  formattedDate,
  formattedStartTime,
  status,
  isPast = false,
  remainingCapacity,
  accessibilities,
  speechless = false,
  className,
}) => {
  const { t } = useTranslation();
  const timeSeparator = t('common.dateTimeSeparator');

  let upcomingStatusContent: React.ReactNode = null;
  if (
    status === OccurrenceStatus.Enrolled ||
    status === OccurrenceStatus.Full
  ) {
    upcomingStatusContent = <OccurrenceStatusBadge status={status} />;
  } else if (typeof remainingCapacity === 'number') {
    upcomingStatusContent = (
      <span className={styles.spotsText}>
        {t('event.occurrencesTable.remainingSpotsLabel', {
          count: remainingCapacity,
        })}
      </span>
    );
  }

  return (
    <span
      className={classNames(
        styles.headingContainer,
        { [styles.pastHeading]: isPast },
        className
      )}
    >
      <span className={styles.dateTimeLine}>
        {formattedDate} • {timeSeparator} {formattedStartTime}
      </span>

      {isPast ? (
        <>
          <span className={styles.statusLine}>
            <span>{t('event.occurrencesTable.eventEnded')}</span>
            <OccurrenceSpecialIcons
              accessibilities={accessibilities}
              speechless={speechless}
              interactive={false}
              muted
            />
          </span>
          {status === OccurrenceStatus.Enrolled && (
            <span className={styles.enrolledBadgeLine}>
              <OccurrenceStatusBadge status={OccurrenceStatus.Enrolled} />
            </span>
          )}
        </>
      ) : (
        <span className={styles.statusLine}>
          {upcomingStatusContent}

          <OccurrenceSpecialIcons
            accessibilities={accessibilities}
            speechless={speechless}
            interactive={false}
          />
        </span>
      )}
    </span>
  );
};

export default OccurrenceAccordionHeading;
