import type { InternalRefetchQueriesInclude } from '@apollo/client';

import profileQuery from '../profile/queries/ProfileQuery';
import { childByIdQuery } from '../child/queries/ChildQueries';
import eventQuery from './queries/eventQuery';
import eventGroupQuery from '../eventGroup/queries/eventGroupQuery';
import { ChildEnrolmentCountDocument } from '../api/generatedTypes/graphql';

type Config = {
  childId: string;
  eventId?: string;
  eventGroupId?: string;
};

/**
 * Builds the list of GraphQL refetch queries required after enrolling or unenrolling a child
 * in an event or event group occurrence.
 */
export default function getEventOrEventGroupOccurrenceRefetchQueries({
  childId,
  eventId,
  eventGroupId,
}: Config): InternalRefetchQueriesInclude {
  const queries: InternalRefetchQueriesInclude = [
    { query: profileQuery },
    {
      query: childByIdQuery,
      variables: {
        id: childId,
      },
    },
    { query: ChildEnrolmentCountDocument, variables: { childId } },
    'eventsSearchQuery',
  ];

  if (eventId) {
    queries.push({
      query: eventQuery,
      variables: {
        id: eventId,
        childId,
      },
    });
  }

  if (eventGroupId) {
    queries.push({
      query: eventGroupQuery,
      variables: {
        id: eventGroupId,
        childId,
      },
    });
  }

  return queries;
}
