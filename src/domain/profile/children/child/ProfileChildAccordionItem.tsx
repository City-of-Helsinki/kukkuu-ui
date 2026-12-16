import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { useQuery, useMutation } from '@apollo/client';
import {
  Accordion,
  AccordionSize,
  ButtonPresetTheme,
  IconCalendarEvent,
  IconSearch,
  IconSize,
  Notification,
  NotificationSize,
} from 'hds-react';
import { toast } from 'react-toastify';
import * as Sentry from '@sentry/browser';

import EditDetailsButton from '../../components/EditDetailsButton';
import Button from '../../../../common/components/button/Button';
import LinkButton from '../../../../common/components/button/LinkButton';
import Icon from '../../../../common/components/icon/Icon';
import { publicSvgIconPaths } from '../../../../public_files';
import useGetPathname from '../../../../common/route/utils/useGetPathname';
import { DEFAULT_DATE_FORMAT } from '../../../../common/time/TimeConstants';
import { formatTime, newDate } from '../../../../common/time/utils';
import { getCurrentLanguage } from '../../../../common/translation/TranslationUtils';
import { childByIdQuery } from '../../../child/queries/ChildQueries';
import {
  editChildMutation,
  deleteChildMutation,
} from '../../../child/mutation/ChildMutation';
import {
  ChildByIdQuery,
  UpdateChildMutationPayloadFieldsFragment,
  DeleteChildMutationPayloadFieldsFragment,
  ProfileQueryDocument,
} from '../../../api/generatedTypes/graphql';
import {
  EnrolmentEventGroup,
  UpcomingEvent,
  UpcomingEventGroup,
  UpcomingEventGroupEvent,
} from '../../../child/types/ChildByIdQueryTypes';
import { MyProfileChild } from '../../types/ProfileQueryTypes';
import {
  getStandaloneEventsPromptState,
  mergePastEventsWithEndedEnrolments,
  partitionProfileEnrolments,
} from '../../ProfileUtil';
import { useProfileContext } from '../../hooks/useProfileContext';
import InvitationLetterModal, {
  InvitationLetterEventGroup,
} from './modal/InvitationLetterModal';
import ProfileChildDetailEditModal from './modal/ProfileChildDetailEditModal';
import ProfileChildSkeleton from '../skeleton/ProfileChildSkeleton';
import ProfileEnrolledEventCard from './ProfileEnrolledEventCard';
import ProfileEventGroupCard from './ProfileEventGroupCard';
import type { ChildDetailEditModalPayload } from './types';
import graphqlClient from '../../../api/client';
import styles from './profileChildAccordionItem.module.scss';

export interface ProfileChildAccordionItemProps {
  child: MyProfileChild;
  initiallyOpen?: boolean;
}

const ProfileChildAccordionItem: React.FC<ProfileChildAccordionItemProps> = ({
  child,
  initiallyOpen = false,
}) => {
  const { t, i18n } = useTranslation();
  const getPathname = useGetPathname();
  const { refetchProfile } = useProfileContext();
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [invitationLetterEventGroup, setInvitationLetterEventGroup] =
    useState<InvitationLetterEventGroup | null>(null);

  const {
    data,
    loading: isChildLoading,
    error: childError,
    refetch: refetchChild,
  } = useQuery<ChildByIdQuery>(childByIdQuery, {
    variables: { id: child.id },
    skip: !child.id,
    notifyOnNetworkStatusChange: true,
  });

  useEffect(() => {
    if (childError) {
      Sentry.captureException(childError);
    }
  }, [childError]);

  const handleRetryChild = () => {
    void refetchChild().catch(() => {});
  };

  const [editChild] = useMutation<UpdateChildMutationPayloadFieldsFragment>(
    editChildMutation
  );

  const [deleteChild] = useMutation<DeleteChildMutationPayloadFieldsFragment>(
    deleteChildMutation,
    {
      client: graphqlClient,
      refetchQueries: [{ query: ProfileQueryDocument }],
      onCompleted: () => {
        refetchProfile();
      },
    }
  );

  const [currentYear] = useState(() => new Date().getFullYear());
  const [currentTime] = useState(() => Date.now());
  const childAge = child.birthyear ? currentYear - child.birthyear : 0;
  const childName = child.name || t('profile.child.default.name.text');

  const childDetail = data?.child;
  const enrolledEvents =
    childDetail?.activeInternalAndTicketSystemEnrolments?.edges
      ?.map((edge) => edge?.node)
      ?.filter((node): node is NonNullable<typeof node> => Boolean(node)) || [];

  const { futureEnrolledEvents, endedActiveEnrolments } =
    partitionProfileEnrolments(enrolledEvents, currentTime);

  const getEnrolmentEvent = (
    enrolment: (typeof futureEnrolledEvents)[number]
  ) => {
    return enrolment.__typename === 'EnrolmentNode'
      ? enrolment.occurrence.event
      : enrolment.event;
  };

  const getEnrolmentEventGroup = (
    enrolment: (typeof futureEnrolledEvents)[number]
  ): EnrolmentEventGroup | null => {
    const ev = getEnrolmentEvent(enrolment) as {
      eventGroup?: EnrolmentEventGroup | null;
    };
    return ev?.eventGroup ?? null;
  };

  const upcomingNodes =
    childDetail?.upcomingEventsAndEventGroups?.edges
      ?.map((edge) => edge?.node)
      ?.filter((node): node is NonNullable<typeof node> => Boolean(node)) || [];

  const upcomingEventGroups = upcomingNodes.filter(
    (node): node is UpcomingEventGroup => node.__typename === 'EventGroupNode'
  );

  const allCandidateEventGroups: UpcomingEventGroup[] = [
    ...upcomingEventGroups,
  ];
  const seenEventGroupIds = new Set(upcomingEventGroups.map((eg) => eg.id));

  for (const enrolment of futureEnrolledEvents) {
    const evGroup = getEnrolmentEventGroup(enrolment);
    if (evGroup?.id && !seenEventGroupIds.has(evGroup.id)) {
      seenEventGroupIds.add(evGroup.id);
      allCandidateEventGroups.push({
        __typename: 'EventGroupNode',
        id: evGroup.id,
        name: evGroup.name ?? null,
        shortDescription: null,
        image: '',
        imageAltText: null,
        enrolmentDeniedReason: null,
        publishedAt: evGroup.publishedAt ?? null,
        invitationMessage: evGroup.invitationMessage ?? null,
        events: { edges: [] },
      });
    }
  }

  const getPublishedGroupEvents = (
    eventGroup: UpcomingEventGroup
  ): UpcomingEventGroupEvent[] => {
    const rawEvents =
      eventGroup.events?.edges
        ?.map((edge) => edge?.node)
        ?.filter((node): node is UpcomingEventGroupEvent => Boolean(node)) ||
      [];
    return rawEvents.filter((ev) => Boolean(ev.publishedAt));
  };

  const getGroupEnrolments = (eventGroup: UpcomingEventGroup) => {
    const groupEventIds = new Set(
      (eventGroup.events?.edges || [])
        .map((edge) => edge?.node?.id)
        .filter((id): id is string => Boolean(id))
    );

    return futureEnrolledEvents.filter((enrolment) => {
      const ev = getEnrolmentEvent(enrolment);
      const evGroup = getEnrolmentEventGroup(enrolment);
      return evGroup?.id === eventGroup.id || groupEventIds.has(ev.id);
    });
  };

  const publishedEventGroupsWithEvents = allCandidateEventGroups.filter(
    (eventGroup) => {
      if (!eventGroup.publishedAt) return false;
      const publishedEvents = getPublishedGroupEvents(eventGroup);
      const groupEnrolments = getGroupEnrolments(eventGroup);
      return publishedEvents.length > 0 || groupEnrolments.length > 0;
    }
  );

  const enrolledIdsInGroups = new Set(
    publishedEventGroupsWithEvents.flatMap((eg) =>
      getGroupEnrolments(eg).map((enrolment) => enrolment.id)
    )
  );

  const standaloneFutureEnrolments = futureEnrolledEvents.filter(
    (enrolment) => !enrolledIdsInGroups.has(enrolment.id)
  );

  const upcomingStandaloneEvents = upcomingNodes.filter(
    (node): node is UpcomingEvent => node.__typename === 'EventNode'
  );

  const enrolledEventIds = new Set(
    futureEnrolledEvents
      .map((enrolment) => getEnrolmentEvent(enrolment)?.id)
      .filter((id): id is string => Boolean(id))
  );

  const availableStandaloneEvents = upcomingStandaloneEvents.filter((event) => {
    if (
      'publishedAt' in event &&
      !(event as { publishedAt?: string | null }).publishedAt
    ) {
      return false;
    }
    return !enrolledEventIds.has(event.id);
  });

  const {
    isEnrollable: isAnyStandaloneEnrollable,
    promptText: standalonePromptText,
  } = getStandaloneEventsPromptState(availableStandaloneEvents, t);

  const apiPastEvents =
    childDetail?.pastEvents?.edges
      ?.map((edge) => edge?.node)
      ?.filter((node): node is NonNullable<typeof node> => Boolean(node)) || [];

  const pastEvents = mergePastEventsWithEndedEnrolments(
    apiPastEvents,
    endedActiveEnrolments
  );

  const getPastEventFormattedText = (
    pastEventId: string,
    pastEventName: string | null | undefined,
    occurrences?: { edges?: Array<{ node?: { time?: string | null } | null } | null> | null } | null
  ) => {
    const name = pastEventName || '';
    // 1. Check if child's profile enrolments has occurrence time for this event
    const enrolledOccTime = child.enrolments?.edges
      ?.map((edge) => edge?.node)
      ?.find((enrolment) => enrolment?.occurrence?.event?.id === pastEventId)
      ?.occurrence?.time;

    const occurrenceTime = enrolledOccTime || occurrences?.edges?.[0]?.node?.time;

    if (occurrenceTime) {
      try {
        const d = newDate(occurrenceTime);
        if (!Number.isNaN(d.getTime())) {
          return `${formatTime(d, DEFAULT_DATE_FORMAT)} ${name}`.trim();
        }
      } catch {
        // Fallback to name
      }
    }

    return name;
  };

  let accordionContent: React.ReactNode;
  if (isChildLoading && !childDetail) {
    accordionContent = <ProfileChildSkeleton />;
  } else if (childError && !childDetail) {
    accordionContent = (
      <div role="alert" className={styles.errorContainer}>
        <Notification
          type="error"
          headingLevel={4}
          notificationAriaLabel={t('consent.texts.ui.notificationAriaLabel')}
          label={t('common.error.title')}
        >
          <p>{t('api.errorMessage')}</p>
          <div className={styles.errorActions}>
            <Button
              variant="secondary"
              theme={ButtonPresetTheme.Black}
              onClick={handleRetryChild}
            >
              {t('search.error.retryButton')}
            </Button>
          </div>
        </Notification>
      </div>
    );
  } else {
    accordionContent = (
      <div className={styles.childCardContent}>
        {/* Left Column: Identity */}
        <div className={styles.leftColumn}>
          <Icon
            src={publicSvgIconPaths['childFaceHappy']}
            alt=""
            className={styles.avatar}
          />
          <p className={styles.childName}>{childName}</p>
          <p className={styles.age}>
            {t('search.hero.childAge', { age: childAge })}
          </p>
          <p className={styles.themePath}>
            {t('profile.child.themePath', {
              themePath: child.themePath?.name || '–',
            })}
          </p>
          <EditDetailsButton
            onClick={() => setIsEditModalOpen(true)}
            ariaLabel={t('profile.child.edit.ariaLabel', { name: childName })}
            label={t('profile.child.edit.buttonText')}
          />
        </div>

        {/* Right Column: Events */}
        <div className={styles.rightColumn}>
          {/* Future Events */}
          <div className={styles.futureEventsSection}>
            <h4 className={styles.sectionHeading}>
              {t('profile.events.future.heading')}
            </h4>

            {standaloneFutureEnrolments.length > 0 && (
              <div className={styles.enrolledList}>
                {standaloneFutureEnrolments.map((enrolment) => (
                  <ProfileEnrolledEventCard
                    key={enrolment.id}
                    childId={child.id}
                    enrolment={enrolment}
                  />
                ))}
              </div>
            )}

            {publishedEventGroupsWithEvents.map((eventGroup) => (
              <ProfileEventGroupCard
                key={eventGroup.id}
                childId={child.id}
                childName={childName}
                eventGroup={eventGroup}
                groupEnrolments={getGroupEnrolments(eventGroup)}
                publishedEvents={getPublishedGroupEvents(eventGroup)}
                onReadInvitationLetter={setInvitationLetterEventGroup}
              />
            ))}

            {availableStandaloneEvents.length > 0 && (
              <div
                className={styles.searchPromptCard}
                data-testid="standalone-events-box"
              >
                <div className={styles.searchPromptDashedBox}>
                  <div className={styles.searchPromptIcon} aria-hidden="true">
                    <IconCalendarEvent size={IconSize.Large} />
                  </div>
                  <p className={styles.searchPromptText}>
                    {standalonePromptText}
                  </p>
                  {isAnyStandaloneEnrollable && (
                    <LinkButton
                      to={`${getPathname('/events')}?child=${encodeURIComponent(child.id)}`}
                      variant="primary"
                      theme={ButtonPresetTheme.Black}
                      iconStart={<IconSearch aria-hidden="true" />}
                      aria-label={t('profile.events.searchButtonAriaLabel', {
                        name: childName,
                      })}
                    >
                      {t('profile.events.searchButton')}
                    </LinkButton>
                  )}
                </div>
              </div>
            )}

            {publishedEventGroupsWithEvents.length === 0 &&
              standaloneFutureEnrolments.length === 0 &&
              availableStandaloneEvents.length === 0 && (
                <div className={styles.notStartedCard}>
                  <Notification
                    type="info"
                    size={NotificationSize.Small}
                    className={styles.notStartedNotification}
                  >
                    {t('profile.events.future.enrolmentNotStarted')}
                  </Notification>
                </div>
              )}
          </div>

          {/* Past Events Accordion */}
          <Accordion
            heading={t('profile.events.past.heading')}
            headingLevel={4}
            size={AccordionSize.Small}
            closeButton={false}
            language={getCurrentLanguage(i18n) as 'fi' | 'sv' | 'en'}
            className={styles.pastEventsAccordion}
            id={`past-events-accordion-${child.id}`}
          >
            {pastEvents.length > 0 ? (
              <ul className={styles.pastEventsList}>
                {pastEvents.map((pastEvent) => (
                  <li key={pastEvent.id} className={styles.pastEventItem}>
                    <Link
                      to={getPathname(
                        `/profile/child/${child.id}/event/${pastEvent.id}/past`
                      )}
                      className={styles.pastEventLink}
                    >
                      {getPastEventFormattedText(
                        pastEvent.id,
                        pastEvent.name,
                        pastEvent.occurrences
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className={styles.noPastEvents}>
                {t('profile.events.past.empty')}
              </p>
            )}
          </Accordion>
        </div>
      </div>
    );
  }

  return (
    <Accordion
      card
      border
      heading={childName}
      headingLevel={3}
      initiallyOpen={initiallyOpen}
      closeButton={false}
      language={getCurrentLanguage(i18n) as 'fi' | 'sv' | 'en'}
      className={styles.accordion}
      id={`child-accordion-${child.id}`}
    >
      {accordionContent}

      {isEditModalOpen && childDetail && (
        <ProfileChildDetailEditModal
          setIsOpen={setIsEditModalOpen}
          childBeingEdited={childDetail}
          editChild={async (payload: ChildDetailEditModalPayload) => {
            try {
              await editChild({
                variables: {
                  input: {
                    id: child.id,
                    ...payload,
                  },
                },
              });
            } catch (error) {
              toast.error(t('registration.submitMutation.errorMessage'));
              Sentry.captureException(error);
              return;
            }
            // The update succeeded; a failed refresh must not be reported as a failed submission.
            try {
              await Promise.all([
                refetchChild(),
                refetchProfile({ throwOnError: true }),
              ]);
            } catch (error) {
              toast.error(t('registration.submitMutation.refreshErrorMessage'));
              Sentry.captureException(error);
            }
          }}
          deleteChild={async () => {
            try {
              await deleteChild({
                variables: {
                  input: {
                    id: child.id,
                  },
                },
              });
            } catch (error) {
              toast.error(t('registration.submitMutation.errorMessage'));
              Sentry.captureException(error);
            }
          }}
        />
      )}
      <InvitationLetterModal
        isOpen={Boolean(invitationLetterEventGroup)}
        onClose={() => setInvitationLetterEventGroup(null)}
        eventGroup={invitationLetterEventGroup}
      />
    </Accordion>
  );
};

export default ProfileChildAccordionItem;
