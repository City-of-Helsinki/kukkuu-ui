import { describe, expect, it } from 'vitest';

import { ChildEnrolmentCountDocument } from '../../api/generatedTypes/graphql';
import { childByIdQuery } from '../../child/queries/ChildQueries';
import eventGroupQuery from '../../eventGroup/queries/eventGroupQuery';
import profileQuery from '../../profile/queries/ProfileQuery';
import getEventOrEventGroupOccurrenceRefetchQueries from '../getEventOrEventGroupOccurrenceRefetchQueries';
import eventQuery from '../queries/eventQuery';

describe('getEventOrEventGroupOccurrenceRefetchQueries', () => {
  it('returns shared queries when only childId is provided', () => {
    expect(
      getEventOrEventGroupOccurrenceRefetchQueries({ childId: 'child-1' })
    ).toEqual([
      { query: profileQuery },
      { query: childByIdQuery, variables: { id: 'child-1' } },
      { query: ChildEnrolmentCountDocument, variables: { childId: 'child-1' } },
      'eventsSearchQuery',
    ]);
  });

  it('includes eventQuery when eventId is provided', () => {
    expect(
      getEventOrEventGroupOccurrenceRefetchQueries({
        childId: 'child-1',
        eventId: 'event-1',
      })
    ).toContainEqual({
      query: eventQuery,
      variables: { id: 'event-1', childId: 'child-1' },
    });
  });

  it('includes eventGroupQuery when eventGroupId is provided', () => {
    expect(
      getEventOrEventGroupOccurrenceRefetchQueries({
        childId: 'child-1',
        eventGroupId: 'group-1',
      })
    ).toContainEqual({
      query: eventGroupQuery,
      variables: { id: 'group-1', childId: 'child-1' },
    });
  });

  it('includes both eventQuery and eventGroupQuery when both ids are provided', () => {
    const queries = getEventOrEventGroupOccurrenceRefetchQueries({
      childId: 'child-1',
      eventId: 'event-1',
      eventGroupId: 'group-1',
    });

    expect(queries).toContainEqual({
      query: eventQuery,
      variables: { id: 'event-1', childId: 'child-1' },
    });
    expect(queries).toContainEqual({
      query: eventGroupQuery,
      variables: { id: 'group-1', childId: 'child-1' },
    });
  });
});
