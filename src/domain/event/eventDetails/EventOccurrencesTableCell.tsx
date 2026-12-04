import React from 'react';
import { useTranslation } from 'react-i18next';

import { isOccurrenceStarted } from '../../../common/time/occurrenceTime';
import type {
  EventOccurrencesTableEvent,
  EventOccurrencesTableOccurrence,
} from './EventOccurrencesTable';
import type {
  EventOccurrencesTableCellContext,
  EventOccurrencesTableColumn,
} from './eventOccurrencesTableColumns';
import { OccurrenceStatus } from './occurrenceStatus';
import { useOccurrenceFeatures } from '../hooks/useOccurrenceFeatures';
import { OccurrenceVenueLink } from './components/OccurrenceVenueLink';
import { OccurrenceSpecialIcons } from './components/OccurrenceSpecialIcons';
import { OccurrenceStatusBadge } from './components/OccurrenceStatusBadge';
import { EventOccurrenceActionButton } from './EventOccurrenceActionButton';
import styles from './eventOccurrencesTable.module.scss';

export type EventOccurrencesTableCellProps = {
  column: EventOccurrencesTableColumn;
  occurrence: EventOccurrencesTableOccurrence;
  event: EventOccurrencesTableEvent;
  childId: string;
  enrolledOccurrenceId?: string | null;
  formattedDate: string;
  formattedStartTime: string;
  formattedDateTime: string;
  status: OccurrenceStatus;
  isPast?: boolean;
  now?: Date | number;
  formatCapacityText: (remaining: number | null | undefined) => string;
  onEnrol: (occurrence: EventOccurrencesTableOccurrence) => void;
  onCancelEnrolment?: (occurrence: EventOccurrencesTableOccurrence) => void;
  onSubscribe: (occurrence: EventOccurrencesTableOccurrence) => void;
  onUnsubscribe: (occurrence: EventOccurrencesTableOccurrence) => void;
  onVenueInfoClick?: (
    venue: NonNullable<EventOccurrencesTableOccurrence['venue']>
  ) => void;
};

/**
 * Renders a single `<td>` cell in the occurrences table according to the column definition,
 * delegating cell presentation cleanly to focused subcomponents.
 */
export const EventOccurrencesTableCell: React.FC<
  EventOccurrencesTableCellProps
> = ({
  column,
  occurrence,
  event,
  childId,
  enrolledOccurrenceId,
  formattedDate,
  formattedStartTime,
  formattedDateTime,
  status,
  isPast = false,
  now,
  formatCapacityText,
  onEnrol,
  onCancelEnrolment,
  onSubscribe,
  onUnsubscribe,
  onVenueInfoClick,
}) => {
  const { t } = useTranslation();
  const { languageText, accessibilities, isSpeechless } =
    useOccurrenceFeatures(occurrence);

  const actionButton = (
    <EventOccurrenceActionButton
      occurrence={occurrence}
      event={event}
      childId={childId}
      enrolledOccurrenceId={enrolledOccurrenceId}
      now={now}
      onEnrol={onEnrol}
      onCancelEnrolment={onCancelEnrolment}
      onSubscribe={onSubscribe}
      onUnsubscribe={onUnsubscribe}
    />
  );

  const cellContext: EventOccurrencesTableCellContext = {
    formattedDate,
    formattedStartTime,
    formattedDateTime,
    isFull: status === OccurrenceStatus.Full,
    status,
    renderActionButton: () => actionButton,
  };

  const getRowStatusSrText = (): string => {
    const isEnrolledHere = enrolledOccurrenceId === occurrence.id;
    const isEnrolledOther = Boolean(
      enrolledOccurrenceId && enrolledOccurrenceId !== occurrence.id
    );
    const canEnrol =
      event.enrolmentDeniedReason === null &&
      !isOccurrenceStarted(occurrence.time, now);

    if (isPast) {
      return isEnrolledHere
        ? t('event.occurrencesTable.rowStatusSr.enrolledEnded')
        : t('event.occurrencesTable.rowStatusSr.ended');
    }
    if (isEnrolledHere) {
      return t('event.occurrencesTable.rowStatusSr.enrolled');
    }
    if (isEnrolledOther) {
      return t('event.occurrencesTable.rowStatusSr.enrolledOther');
    }
    if (!canEnrol) {
      return t('event.occurrencesTable.rowStatusSr.cannotEnrol');
    }
    if (status === OccurrenceStatus.Full) {
      return t('event.occurrencesTable.rowStatusSr.full');
    }
    return t('event.occurrencesTable.rowStatusSr.canEnrol');
  };

  const renderCellContent = (): React.ReactNode => {
    if (column.renderCell) {
      return column.renderCell(occurrence, cellContext);
    }

    switch (column.id) {
      case 'dateTime':
        return (
          <>
            <span aria-hidden="true">{formattedDateTime}</span>
            <span className="visually-hidden">
              {`${formattedDateTime}, ${getRowStatusSrText()}`}
            </span>
          </>
        );

      case 'venueName':
        return (
          <OccurrenceVenueLink
            venue={occurrence.venue}
            onVenueInfoClick={onVenueInfoClick}
            interactive={!isPast}
          />
        );

      case 'language':
        return languageText;

      case 'specialFeatures':
        return (
          <OccurrenceSpecialIcons
            accessibilities={accessibilities}
            speechless={isSpeechless}
            interactive={!isPast}
            muted={isPast}
          />
        );

      case 'capacity':
        if (
          status === OccurrenceStatus.Enrolled ||
          status === OccurrenceStatus.Full
        ) {
          return <OccurrenceStatusBadge status={status} />;
        }
        if (status === OccurrenceStatus.Past) {
          return (
            <>
              <span aria-hidden="true">–</span>
              <span className="visually-hidden">
                {t('event.occurrencesTable.capacityNotAvailableSr')}
              </span>
            </>
          );
        }
        return formatCapacityText(occurrence.remainingCapacity);

      case 'action':
        if (isPast) {
          return (
            <span className={styles.pastActionText}>
              {t('event.occurrencesTable.eventEnded')}
            </span>
          );
        }
        return actionButton;
    }
  };

  const cellClassName = column.cellClassName ?? styles.cell;

  if (column.id === 'dateTime') {
    return (
      <th scope="row" className={cellClassName}>
        {renderCellContent()}
      </th>
    );
  }

  return <td className={cellClassName}>{renderCellContent()}</td>;
};

export default EventOccurrencesTableCell;
