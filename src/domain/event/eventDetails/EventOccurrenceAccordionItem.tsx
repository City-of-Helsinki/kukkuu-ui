import React, { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import classNames from 'classnames';
import {
  Button as HdsButton,
  ButtonSize,
  ButtonVariant,
  IconAngleDown,
  IconAngleUp,
  useAccordion,
} from 'hds-react';

import { DEFAULT_TIME_FORMAT } from '../../../common/time/TimeConstants';
import {
  formatOccurrenceDateLong,
  formatOccurrenceTimeRange,
  isOccurrenceEnded,
} from '../../../common/time/occurrenceTime';
import { formatTime, newDate } from '../../../common/time/utils';
import type {
  EventOccurrencesTableEvent,
  EventOccurrencesTableOccurrence,
} from './EventOccurrencesTable';
import { getOccurrenceStatus } from './occurrenceStatus';
import { useOccurrenceFeatures } from '../hooks/useOccurrenceFeatures';
import { OccurrenceAccordionHeading } from './components/OccurrenceAccordionHeading';
import { OccurrenceDetailsList } from './components/OccurrenceDetailsList';
import styles from './eventOccurrenceAccordionItem.module.scss';

export type EventOccurrenceAccordionItemProps = {
  occurrence: EventOccurrencesTableOccurrence;
  event: EventOccurrencesTableEvent;
  childId: string;
  enrolledOccurrenceId?: string | null;
  now?: Date | number;
  initiallyOpen?: boolean;
  onEnrol: (occurrence: EventOccurrencesTableOccurrence) => void;
  onCancelEnrolment?: (occurrence: EventOccurrencesTableOccurrence) => void;
  onSubscribe: (occurrence: EventOccurrencesTableOccurrence) => void;
  onUnsubscribe: (occurrence: EventOccurrencesTableOccurrence) => void;
  onVenueInfoClick?: (
    venue: NonNullable<EventOccurrencesTableOccurrence['venue']>
  ) => void;
};

/**
 * Mobile HDS Accordion card representing an individual occurrence matching Figma designs:
 * 2-line header with date, start time, remaining capacity badge, and special feature icons;
 * expanded body displaying time range, venue link, address, languages, accessibilities,
 * and the primary action button.
 */
export const EventOccurrenceAccordionItem: React.FC<
  EventOccurrenceAccordionItemProps
> = ({
  occurrence,
  event,
  childId,
  enrolledOccurrenceId,
  now,
  initiallyOpen = false,
  onEnrol,
  onCancelEnrolment,
  onSubscribe,
  onUnsubscribe,
  onVenueInfoClick,
}) => {
  const { t, i18n } = useTranslation();
  const headerButtonRef = useRef<HTMLButtonElement>(null);
  const { isOpen, buttonProps, contentProps, closeAccordion } = useAccordion({
    initiallyOpen,
  });

  const formattedDate = formatOccurrenceDateLong(
    occurrence.time,
    i18n.language
  );
  const startTime = formatTime(newDate(occurrence.time), DEFAULT_TIME_FORMAT);
  const formattedTimeRange = formatOccurrenceTimeRange(
    occurrence.time,
    event.duration
  );
  const timeSeparator = t('common.dateTimeSeparator');
  const closeLabel = t('event.occurrencesTable.close');
  const closeAriaLabel = `${closeLabel} ${formattedDate} ${timeSeparator} ${startTime}`;

  const isPast = isOccurrenceEnded(occurrence.time, event.duration, now);
  const isEnrolledHere = enrolledOccurrenceId === occurrence.id;
  const status = getOccurrenceStatus({
    remainingCapacity: occurrence.remainingCapacity,
    isEnrolledHere,
    isPast,
  });

  const { languageText, accessibilities, isSpeechless } =
    useOccurrenceFeatures(occurrence);

  const accordionId = `occurrence-accordion-${occurrence.id}`;
  const headingId = `${accordionId}-heading`;
  const contentId = `${accordionId}-content`;

  const handleClose = () => {
    closeAccordion();
    headerButtonRef.current?.focus();
  };

  return (
    <div
      id={accordionId}
      className={classNames(styles.accordion, {
        [styles.pastAccordion]: isPast,
      })}
    >
      <div className={styles.accordionHeader}>
        <h3 id={headingId} className={styles.heading}>
          <button
            ref={headerButtonRef}
            type="button"
            {...buttonProps}
            aria-controls={contentId}
            className={styles.headerButton}
          >
            <OccurrenceAccordionHeading
              formattedDate={formattedDate}
              formattedStartTime={startTime}
              status={status}
              isPast={isPast}
              remainingCapacity={occurrence.remainingCapacity}
              accessibilities={accessibilities}
              speechless={isSpeechless}
            />
            {isOpen ? (
              <IconAngleUp
                aria-hidden="true"
                className={styles.toggleIcon}
              />
            ) : (
              <IconAngleDown
                aria-hidden="true"
                className={styles.toggleIcon}
              />
            )}
          </button>
        </h3>
      </div>

      <section
        id={contentId}
        aria-labelledby={headingId}
        className={styles.accordionContent}
        {...contentProps}
      >
        <OccurrenceDetailsList
          occurrence={occurrence}
          event={event}
          childId={childId}
          enrolledOccurrenceId={enrolledOccurrenceId}
          isPast={isPast}
          now={now}
          formattedTimeRange={formattedTimeRange}
          languageText={languageText}
          accessibilities={accessibilities}
          onEnrol={onEnrol}
          onCancelEnrolment={onCancelEnrolment}
          onSubscribe={onSubscribe}
          onUnsubscribe={onUnsubscribe}
          onVenueInfoClick={onVenueInfoClick}
        />

        <HdsButton
          type="button"
          data-testid={`${accordionId}-closeButton`}
          aria-label={closeAriaLabel}
          className={styles.closeButton}
          size={ButtonSize.Small}
          variant={ButtonVariant.Supplementary}
          iconEnd={<IconAngleUp aria-hidden="true" />}
          onClick={handleClose}
        >
          {closeLabel}
        </HdsButton>
      </section>
    </div>
  );
};

export default EventOccurrenceAccordionItem;
