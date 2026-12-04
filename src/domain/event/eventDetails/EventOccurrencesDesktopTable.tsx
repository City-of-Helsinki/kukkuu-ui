import React, { useId } from 'react';
import { useTranslation } from 'react-i18next';

import { isOccurrenceEnded } from '../../../common/time/occurrenceTime';
import type { EventOccurrencesTableColumn } from './eventOccurrencesTableColumns';
import type {
  EventOccurrencesTableEvent,
  EventOccurrencesTableOccurrence,
} from './EventOccurrencesTable';
import { EventOccurrencesTableRow } from './EventOccurrencesTableRow';
import styles from './eventOccurrencesTable.module.scss';

export type EventOccurrencesDesktopTableProps = {
  columns: EventOccurrencesTableColumn[];
  occurrences: EventOccurrencesTableOccurrence[];
  event: EventOccurrencesTableEvent;
  childId: string;
  enrolledOccurrenceId?: string | null;
  now?: Date | number;
  formatCapacityText: (remainingCapacity?: number | null) => string;
  onEnrol: (occurrence: EventOccurrencesTableOccurrence) => void;
  onCancelEnrolment?: (occurrence: EventOccurrencesTableOccurrence) => void;
  onSubscribe: (occurrence: EventOccurrencesTableOccurrence) => void;
  onUnsubscribe: (occurrence: EventOccurrencesTableOccurrence) => void;
  onVenueInfoClick?: (
    venue: NonNullable<EventOccurrencesTableOccurrence['venue']>
  ) => void;
};

/**
 * Desktop table rendering occurrence rows with 7 columns matching the Figma design.
 */
export const EventOccurrencesDesktopTable: React.FC<
  EventOccurrencesDesktopTableProps
> = ({
  columns,
  occurrences,
  event,
  childId,
  enrolledOccurrenceId,
  now,
  formatCapacityText,
  onEnrol,
  onCancelEnrolment,
  onSubscribe,
  onUnsubscribe,
  onVenueInfoClick,
}) => {
  const { t } = useTranslation();
  const pastNoteId = useId();
  const hasPastOccurrences = occurrences.some((occ) =>
    isOccurrenceEnded(occ.time, event.duration, now)
  );

  return (
    <div className={styles.tableWrapper}>
      {hasPastOccurrences && (
        <p id={pastNoteId} className="visually-hidden">
          {t('event.occurrencesTable.includesPastOccurrencesSrNote')}
        </p>
      )}
      <table
        className={styles.table}
        aria-labelledby="occurrences-table"
        aria-describedby={hasPastOccurrences ? pastNoteId : undefined}
      >
        <thead>
          <tr className={styles.headerRow}>
            {columns.map((column) => (
              <th
                key={column.id}
                scope="col"
                className={column.headerClassName}
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {occurrences.map((occurrence) => (
            <EventOccurrencesTableRow
              key={occurrence.id}
              columns={columns}
              occurrence={occurrence}
              event={event}
              childId={childId}
              enrolledOccurrenceId={enrolledOccurrenceId}
              now={now}
              formatCapacityText={formatCapacityText}
              onEnrol={onEnrol}
              onCancelEnrolment={onCancelEnrolment}
              onSubscribe={onSubscribe}
              onUnsubscribe={onUnsubscribe}
              onVenueInfoClick={onVenueInfoClick}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EventOccurrencesDesktopTable;
