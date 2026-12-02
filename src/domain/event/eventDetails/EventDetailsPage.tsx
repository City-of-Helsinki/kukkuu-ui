import React from 'react';
import { useTranslation } from 'react-i18next';

import Breadcrumb, {
  BreadcrumbListItem,
} from '../../../common/components/breadcrumb/Breadcrumb';
import useGetPathname from '../../../common/route/utils/useGetPathname';
import usePageQuery from '../../../hooks/usePageQuery';
import { getCmsPageTitle } from '../../../utils/cmsUtils';
import AppConfig from '../../app/AppConfig';
import PageMeta from '../../app/layout/utilityComponents/PageMeta';
import { useCmsBreadcrumbs } from '../../headlessCms/breadcrumbUtils';
import EventHero, {
  EventHeroEvent,
  EventHeroOccurrence,
} from '../eventHero/EventHero';
import EventContent from '../eventContent/EventContent';
import type { EventSidebarOccurrence } from '../eventContent/EventInfoSidebar';
import EventOccurrencesTableSection from './EventOccurrencesTableSection';
import type { EventOccurrencesTableOccurrence } from './EventOccurrencesTable';
import EventTicketSystemSection from './EventTicketSystemSection';
import { externalTicketSystems } from '../constants/ExternalTicketSystemConstants';
import { EventParticipantsPerInvite } from '../../api/generatedTypes/graphql';
import styles from './eventDetailsPage.module.scss';

export type EventDetailsPageOccurrence = EventHeroOccurrence &
  EventSidebarOccurrence &
  EventOccurrencesTableOccurrence;

export type EventDetailsPageProps = {
  event: EventHeroEvent & {
    name?: string | null;
    description?: string | null;
    shortDescription?: string | null;
    duration?: number | null;
    capacityPerOccurrence?: number | null;
    participantsPerInvite?: EventParticipantsPerInvite | null;
    eventGroup?: { id: string } | null;
  };
  allOccurrences?: EventDetailsPageOccurrence[];
  upcomingOccurrences?: EventDetailsPageOccurrence[];
  childId: string;
  children?: React.ReactNode;
};

export const EventDetailsPage: React.FC<EventDetailsPageProps> = ({
  event,
  allOccurrences = [],
  upcomingOccurrences,
  childId,
  children,
}) => {
  const summaryOccurrences =
    upcomingOccurrences && upcomingOccurrences.length > 0
      ? upcomingOccurrences
      : allOccurrences;
  const { t } = useTranslation();
  const getPathname = useGetPathname();
  const { data: searchPageData } = usePageQuery(AppConfig.cmsSearchContextPath);
  const searchPage = searchPageData?.page;

  const isExternalTicketSystem = Boolean(
    event.ticketSystem?.type &&
      externalTicketSystems.includes(event.ticketSystem.type)
  );

  const eventsPathWithChild = `${getPathname('/events')}?child=${encodeURIComponent(childId)}`;
  const searchBreadcrumbs = useCmsBreadcrumbs(searchPage, {
    disableLastLink: false,
    fallbackBreadcrumbs: [
      {
        title: t('common.breadcrumbs.home'),
        path: getPathname('/'),
      },
      {
        title: getCmsPageTitle(searchPage) || t('common.breadcrumbs.events'),
        path: eventsPathWithChild,
      },
    ],
  }).map((item, index, arr) =>
    index === arr.length - 1 ? { ...item, path: eventsPathWithChild } : item
  );

  const breadcrumbs: BreadcrumbListItem[] = [
    ...searchBreadcrumbs,
    {
      title: event.name || '',
      path: null,
    },
  ];

  return (
    <>
      <PageMeta
        title={event.name || undefined}
        description={event.shortDescription || undefined}
      />
      <div className={styles.eventDetailsPage}>
        <div className={styles.breadcrumbsWrapper}>
          <Breadcrumb
            aria-label={t('common.breadcrumbNavigationLabel')}
            list={breadcrumbs}
            className={styles.breadcrumbs}
          />
        </div>
        <EventHero
          event={event}
          allOccurrences={allOccurrences}
          upcomingOccurrences={upcomingOccurrences}
          childId={childId}
        />
        <EventContent
          event={event}
          occurrences={summaryOccurrences}
        >
          {children}
        </EventContent>

        {isExternalTicketSystem ? (
          <EventTicketSystemSection event={event} childId={childId} />
        ) : (
          <EventOccurrencesTableSection
            event={event}
            occurrences={allOccurrences}
            childId={childId}
          />
        )}
      </div>
    </>
  );
};

export default EventDetailsPage;
