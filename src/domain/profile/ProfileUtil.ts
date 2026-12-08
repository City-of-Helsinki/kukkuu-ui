import capitalize from 'lodash/capitalize';
import type { TFunction } from 'i18next';

import { isOccurrenceEnded } from '../../common/time/occurrenceTime';
import { EnrolmentDeniedReason } from '../api/generatedTypes/graphql';
import { Child } from '../child/types/ChildInputTypes';
import {
  getEarliestRegistrationOpensAt,
  getEnrolmentDeniedNotice,
} from '../event/EventUtils';
import { getEligibleCities } from '../registration/notEligible/NotEligibleUtils';
import {
  ChildByIdResponse,
  InternalEnrolment,
  InternalOrTicketSystemEnrolment,
} from '../child/types/ChildByIdQueryTypes';

export type ProfilePastEventItem = {
  id: string;
  name?: string | null;
  occurrences?: {
    edges?: Array<{
      node?: { id?: string; time?: string | null } | null;
    } | null> | null;
  } | null;
};

/**
 * Partitions a child's `activeInternalAndTicketSystemEnrolments` into
 * active/upcoming enrolments and already-ended internal enrolments.
 *
 * The Kukkuu GraphQL API's `activeInternalAndTicketSystemEnrolments` keeps
 * occurrences active for a leeway period (~1 hour) after they end before
 * moving them into `child.pastEvents`. Partitioning internal enrolments at
 * `startTime + duration` ensures ongoing occurrences stay in Future Events
 * while ended occurrences can immediately move to Past Events with no
 * visibility gap.
 */
export const partitionProfileEnrolments = <
  T extends InternalOrTicketSystemEnrolment,
>(
  enrolments: T[],
  now: Date | number = Date.now()
): {
  futureEnrolledEvents: T[];
  endedActiveEnrolments: InternalEnrolment[];
} => {
  const futureEnrolledEvents: T[] = [];
  const endedActiveEnrolments: InternalEnrolment[] = [];

  for (const enrolment of enrolments) {
    if (
      enrolment.__typename === 'EnrolmentNode' &&
      enrolment.occurrence?.time &&
      isOccurrenceEnded(
        enrolment.occurrence.time,
        enrolment.occurrence.event?.duration,
        now
      )
    ) {
      endedActiveEnrolments.push(enrolment);
    } else {
      futureEnrolledEvents.push(enrolment);
    }
  }

  return { futureEnrolledEvents, endedActiveEnrolments };
};

/**
 * Merges ended internal enrolments still returned by the API's active
 * enrolments leeway window into `child.pastEvents`, deduplicated by event ID.
 */
export const mergePastEventsWithEndedEnrolments = <
  TPastEvent extends ProfilePastEventItem,
>(
  apiPastEvents: TPastEvent[],
  endedActiveEnrolments: InternalEnrolment[]
): Array<TPastEvent | ProfilePastEventItem> => {
  const apiPastEventIds = new Set(apiPastEvents.map((ev) => ev.id));

  const endedEnrolmentPastEvents: ProfilePastEventItem[] = endedActiveEnrolments
    .filter((enrolment) => !apiPastEventIds.has(enrolment.occurrence.event.id))
    .map((enrolment) => ({
      id: enrolment.occurrence.event.id,
      name: enrolment.occurrence.event.name,
      occurrences: {
        edges: [
          {
            node: {
              id: enrolment.occurrence.id,
              time: enrolment.occurrence.time,
            },
          },
        ],
      },
    }));

  return [...endedEnrolmentPastEvents, ...apiPastEvents];
};

/**
 * Normalize child data from API response to a format usable by child form.
 */
export const normalizeProfileChild = (
  profileChild: ChildByIdResponse
): Omit<Child, 'languagesSpokenAtHome'> => {
  const { relationships, themePath, ...childWithoutRelationships } =
    profileChild;
  const defaultHomeCity = capitalize(getEligibleCities()[0]);

  return {
    ...childWithoutRelationships,
    themePathId: themePath?.id ?? '',
    relationship: {
      type: relationships.edges[0]?.node?.type,
    },
    homeCity: defaultHomeCity,
  };
};

/**
 * Computes whether any standalone upcoming event is open for enrolment and
 * returns the appropriate prompt or enrolment-denied notice.
 */
export const getStandaloneEventsPromptState = (
  events: ReadonlyArray<{
    enrolmentDeniedReason?: EnrolmentDeniedReason | null;
    registrationOpensAt?: string | null;
  }>,
  t: TFunction
): { isEnrollable: boolean; promptText: string } => {
  const isEnrollable = events.some((event) => !event.enrolmentDeniedReason);
  if (isEnrollable) {
    return {
      isEnrollable: true,
      promptText: t('profile.events.searchPrompt'),
    };
  }

  const registrationNotOpenEvents = events.filter(
    (event) =>
      event.enrolmentDeniedReason === EnrolmentDeniedReason.RegistrationNotOpen
  );
  const deniedReason =
    registrationNotOpenEvents[0]?.enrolmentDeniedReason ??
    events.find((event) => Boolean(event.enrolmentDeniedReason))
      ?.enrolmentDeniedReason;

  return {
    isEnrollable: false,
    promptText: getEnrolmentDeniedNotice({
      t,
      enrolmentDeniedReason: deniedReason,
      registrationOpensAt: getEarliestRegistrationOpensAt(
        registrationNotOpenEvents
      ),
    }),
  };
};
