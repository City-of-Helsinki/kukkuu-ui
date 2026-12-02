import capitalize from 'lodash/capitalize';

import { isOccurrenceEnded } from '../../common/time/occurrenceTime';
import { Child } from '../child/types/ChildInputTypes';
import { getEligibleCities } from '../registration/notEligible/NotEligibleUtils';
import {
  ChildByIdResponse,
  InternalEnrolment,
  InternalOrTicketSystemEnrolment,
} from '../child/types/ChildByIdQueryTypes';
import { Project, MyProfileChildren } from './types/ProfileQueryTypes';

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
 * @deprecated No longer used after `ProfileChildrenList` was redesigned with accordions.
 */
export const getProjectsFromProfileQuery = (
  children: MyProfileChildren
): Project[] => {
  const empty: Project = {
    id: '',
    name: '',
    year: 0,
  };

  return children?.edges
    ?.map((child) => child?.node?.project || empty)
    .filter(
      (project, i, arr) => arr.findIndex((t) => t.id === project.id) === i
    )
    .sort((a, b) => ((a.year || 0) > (b.year || 0) ? 1 : -1));
};
