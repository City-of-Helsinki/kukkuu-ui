import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Notification } from 'hds-react';
import { ContentContainer } from '@city-of-helsinki/react-helsinki-headless-cms';

import EventOccurrencesTable, {
  EventOccurrencesTableEvent,
  EventOccurrencesTableOccurrence,
} from './EventOccurrencesTable';
import VenueDetailsModal, {
  VenueDetailsModalVenue,
} from './VenueDetailsModal';
import EnrolOccurrenceModal from '../modal/EnrolOccurrenceModal';
import UnenrolModal from '../modal/UnenrolModal';
import EventNotificationSubscriptionModal from '../EventNotificationSubscriptionModal';
import useUnsubscribeFromFreeSpotNotificationMutation from '../useUnsubscribeFromFreeSpotNotificationMutation';
import { isOccurrenceEnded } from '../../../common/time/occurrenceTime';
import { useChildEnrolment } from '../hooks/useChildEnrolment';
import { getEnrolmentDeniedNotice } from '../EventUtils';
import { EventParticipantsPerInvite } from '../../api/generatedTypes/graphql';
import styles from './eventOccurrencesTable.module.scss';

export type EventOccurrencesTableSectionProps = {
  event: EventOccurrencesTableEvent & {
    shortDescription?: string | null;
    participantsPerInvite?: EventParticipantsPerInvite | null;
    eventGroup?: { id: string } | null;
  };
  occurrences: EventOccurrencesTableOccurrence[];
  childId: string;
};

export const EventOccurrencesTableSection: React.FC<
  EventOccurrencesTableSectionProps
> = ({ event, occurrences, childId }) => {
  const { t } = useTranslation();

  const enrolmentInfo = useChildEnrolment(childId, event.id);

  const [enrollingOccurrence, setEnrollingOccurrence] =
    useState<EventOccurrencesTableOccurrence | null>(null);

  const [cancellingOccurrence, setCancellingOccurrence] =
    useState<EventOccurrencesTableOccurrence | null>(null);

  const [subscribingOccurrence, setSubscribingOccurrence] =
    useState<EventOccurrencesTableOccurrence | null>(null);

  const [selectedVenue, setSelectedVenue] =
    useState<VenueDetailsModalVenue | null>(null);

  const [unsubscribe] = useUnsubscribeFromFreeSpotNotificationMutation(
    event.id,
    childId
  );

  const handleUnsubscribe = async (
    occ: EventOccurrencesTableOccurrence
  ) => {
    await unsubscribe({
      variables: {
        input: {
          childId,
          occurrenceId: occ.id,
        },
      },
    });
  };

  const hasOtherUpcomingOccurrences =
    enrolmentInfo.isEnrolledInEvent &&
    occurrences.some(
      (occ) =>
        occ.id !== enrolmentInfo.enrolledOccurrenceId &&
        !isOccurrenceEnded(occ.time, event.duration)
    );

  return (
    <section
      className={styles.occurrencesTableSection}
      aria-labelledby="occurrences-table"
    >
      <ContentContainer>
        <h2 id="occurrences-table" tabIndex={-1} className={styles.heading}>
          {t('event.occurrencesTable.title')}
        </h2>

        {event.enrolmentDeniedReason && !enrolmentInfo.isEnrolledInEvent && (
          <div className={styles.notificationWrapper}>
            <Notification
              type="alert"
              notificationAriaLabel={t(
                'consent.texts.ui.notificationAriaLabel'
              )}
            >
              {getEnrolmentDeniedNotice({
                t,
                enrolmentDeniedReason: event.enrolmentDeniedReason,
                registrationOpensAt: event.registrationOpensAt,
              })}
            </Notification>
          </div>
        )}

        {hasOtherUpcomingOccurrences && (
          <div className={styles.notificationWrapper}>
            <Notification
              type="info"
              notificationAriaLabel={t(
                'consent.texts.ui.notificationAriaLabel'
              )}
            >
              {t('event.occurrencesTable.alreadyEnrolledNotice')}
            </Notification>
          </div>
        )}

        <EventOccurrencesTable
          event={event}
          occurrences={occurrences}
          childId={childId}
          enrolledOccurrenceId={enrolmentInfo.enrolledOccurrenceId}
          onEnrol={(occ) => setEnrollingOccurrence(occ)}
          onCancelEnrolment={(occ) => setCancellingOccurrence(occ)}
          onSubscribe={(occ) => setSubscribingOccurrence(occ)}
          onUnsubscribe={handleUnsubscribe}
          onVenueInfoClick={(venue) => setSelectedVenue(venue)}
        />
      </ContentContainer>

      {selectedVenue && (
        <VenueDetailsModal
          isOpen={Boolean(selectedVenue)}
          onClose={() => setSelectedVenue(null)}
          venue={selectedVenue}
        />
      )}

      {cancellingOccurrence && (
        <UnenrolModal
          isOpen={Boolean(cancellingOccurrence)}
          setIsOpen={(open) => {
            if (!open) setCancellingOccurrence(null);
          }}
          childId={childId}
          occurrenceId={cancellingOccurrence.id}
          eventId={event.id}
          eventGroupId={event.eventGroup?.id}
          occurrence={{
            id: cancellingOccurrence.id,
            time: cancellingOccurrence.time,
            venue: cancellingOccurrence.venue,
            event: {
              id: event.id,
              name: event.name || '',
              duration: event.duration,
              eventGroup: event.eventGroup,
            },
          }}
          event={{
            id: event.id,
            name: event.name || '',
            duration: event.duration,
            eventGroup: event.eventGroup,
          }}
          childName={enrolmentInfo.childName}
          extraChildrenCount={enrolmentInfo.extraChildrenCount}
          extraGuardiansCount={enrolmentInfo.extraGuardiansCount}
        />
      )}

      {enrollingOccurrence && (
        <EnrolOccurrenceModal
          isOpen={Boolean(enrollingOccurrence)}
          onClose={() => setEnrollingOccurrence(null)}
          childId={childId}
          occurrence={{
            ...enrollingOccurrence,
          }}
          event={{
            ...event,
            name: event.name || '',
          }}
        />
      )}

      {subscribingOccurrence && (
        <EventNotificationSubscriptionModal
          childId={childId}
          eventId={event.id}
          eventOccurrence={{
            ...subscribingOccurrence,
            event: {
              name: event.name ?? null,
            },
          }}
          isOpen={Boolean(subscribingOccurrence)}
          setIsOpen={(isOpen) => {
            if (!isOpen) setSubscribingOccurrence(null);
          }}
          onSubscribed={() => setSubscribingOccurrence(null)}
        />
      )}
    </section>
  );
};

export default EventOccurrencesTableSection;
