import {
  getStandaloneEventsPromptState,
  mergePastEventsWithEndedEnrolments,
  normalizeProfileChild,
  partitionProfileEnrolments,
} from '../ProfileUtil';
import {
  EnrolmentDeniedReason,
  RelationshipTypeEnum,
  ChildByIdQuery,
  EventParticipantsPerInvite,
} from '../../api/generatedTypes/graphql';
import i18n from '../../../common/translation/i18n/i18nInit';
import { fakeThemePath } from '../../../utils/eventMockDataUtils';
import type { InternalOrTicketSystemEnrolment } from '../../child/types/ChildByIdQueryTypes';

type ChildByIdResponse = ChildByIdQuery['child'];

describe('ProfileUtils', () => {
  describe('normalizeProfileChild', () => {
    test('input a fetched child and return a child for mutation', () => {
      const themePath = fakeThemePath({ slug: 'story', name: 'Tarina' });
      const child: NonNullable<ChildByIdResponse> = {
        id: 'foo',
        name: 'foo bar',
        birthyear: 2020,
        postalCode: '00100',
        themePath,
        project: {
          id: '1',
          year: 2020,
          name: 'Project name',
        },
        upcomingEventsAndEventGroups: {
          edges: [],
        },
        pastEvents: {
          edges: [],
        },
        relationships: {
          edges: [
            {
              node: {
                id: '1',
                type: RelationshipTypeEnum.Parent,
              },
            },
          ],
        },
        activeInternalAndTicketSystemEnrolments: null,
      };

      // Have relationship and homeCity autofill
      const expected = {
        id: 'foo',
        name: 'foo bar',
        homeCity: 'Helsinki',
        activeInternalAndTicketSystemEnrolments: null,
        birthyear: 2020,
        postalCode: '00100',
        themePathId: themePath.id,
        project: { id: '1', name: 'Project name', year: 2020 },
        upcomingEventsAndEventGroups: { edges: [] },
        pastEvents: { edges: [] },
        relationship: {
          type: 'PARENT',
        },
      };

      const outputChild = normalizeProfileChild(child);

      expect(outputChild).toEqual(expected);
    });
  });

  describe('partitionProfileEnrolments', () => {
    const createInternalEnrolment = (
      id: string,
      eventId: string,
      time: string,
      duration: number | null
    ): InternalOrTicketSystemEnrolment => ({
      __typename: 'EnrolmentNode',
      id,
      referenceId: `ref-${id}`,
      occurrence: {
        __typename: 'OccurrenceNode',
        id: `occ-${id}`,
        time,
        languages: [],
        venue: {
          __typename: 'VenueNode',
          id: 'v-1',
          name: 'Annantalo',
          address: 'Annankatu 30',
        },
        event: {
          __typename: 'EventNode',
          id: eventId,
          name: `Event ${eventId}`,
          shortDescription: null,
          duration,
          image: '',
          imageAltText: null,
          participantsPerInvite: EventParticipantsPerInvite.Family,
          eventGroup: null,
        },
      },
    });

    const ticketmasterEnrolment: InternalOrTicketSystemEnrolment = {
      __typename: 'TicketmasterEnrolmentNode',
      id: 'tm-1',
      event: {
        __typename: 'EventNode',
        id: 'ev-tm',
        name: 'Ticketmaster Event',
        shortDescription: null,
        duration: 60,
        image: '',
        imageAltText: null,
        participantsPerInvite: EventParticipantsPerInvite.Family,
        eventGroup: null,
      },
    };

    test('keeps ongoing and upcoming internal enrolments and external ticket system enrolments in future', () => {
      const now = new Date('2026-10-04T10:30:00Z'); // 13:30 Helsinki
      const ongoing = createInternalEnrolment(
        'enrol-ongoing',
        'ev-ongoing',
        '2026-10-04T10:00:00Z', // 13:00–14:00 Helsinki
        60
      );
      const upcoming = createInternalEnrolment(
        'enrol-upcoming',
        'ev-upcoming',
        '2026-10-05T10:00:00Z',
        60
      );
      const ended = createInternalEnrolment(
        'enrol-ended',
        'ev-ended',
        '2026-10-04T09:00:00Z', // 12:00–13:00 Helsinki (ended 30 min ago, still in API leeway)
        60
      );

      const { futureEnrolledEvents, endedActiveEnrolments } =
        partitionProfileEnrolments(
          [ongoing, upcoming, ended, ticketmasterEnrolment],
          now
        );

      expect(futureEnrolledEvents.map((e) => e.id)).toEqual([
        'enrol-ongoing',
        'enrol-upcoming',
        'tm-1',
      ]);
      expect(endedActiveEnrolments.map((e) => e.id)).toEqual(['enrol-ended']);
    });
  });

  describe('mergePastEventsWithEndedEnrolments', () => {
    test('prepends ended active enrolments and deduplicates against API pastEvents', () => {
      const apiPastEvents = [
        {
          id: 'ev-already-past',
          name: 'Already Past Event',
          occurrences: {
            edges: [{ node: { id: 'occ-old', time: '2026-09-01T10:00:00Z' } }],
          },
        },
      ];
      const endedEnrolments = [
        {
          __typename: 'EnrolmentNode' as const,
          id: 'enrol-1',
          referenceId: 'ref-1',
          occurrence: {
            __typename: 'OccurrenceNode' as const,
            id: 'occ-new-past',
            time: '2026-10-04T09:00:00Z',
            languages: [],
            venue: {
              __typename: 'VenueNode' as const,
              id: 'v-1',
              name: 'Annantalo',
              address: 'Annankatu 30',
            },
            event: {
              __typename: 'EventNode' as const,
              id: 'ev-just-ended',
              name: 'Just Ended Event',
              shortDescription: null,
              duration: 60,
              image: '',
              imageAltText: null,
              participantsPerInvite: EventParticipantsPerInvite.Family,
              eventGroup: null,
            },
          },
        },
        {
          __typename: 'EnrolmentNode' as const,
          id: 'enrol-dup',
          referenceId: 'ref-dup',
          occurrence: {
            __typename: 'OccurrenceNode' as const,
            id: 'occ-old',
            time: '2026-09-01T10:00:00Z',
            languages: [],
            venue: {
              __typename: 'VenueNode' as const,
              id: 'v-1',
              name: 'Annantalo',
              address: 'Annankatu 30',
            },
            event: {
              __typename: 'EventNode' as const,
              id: 'ev-already-past',
              name: 'Already Past Event',
              shortDescription: null,
              duration: 60,
              image: '',
              imageAltText: null,
              participantsPerInvite: EventParticipantsPerInvite.Family,
              eventGroup: null,
            },
          },
        },
      ];

      const merged = mergePastEventsWithEndedEnrolments(
        apiPastEvents,
        endedEnrolments
      );

      expect(merged.map((ev) => ev.id)).toEqual([
        'ev-just-ended',
        'ev-already-past',
      ]);
      expect(merged[0].occurrences?.edges?.[0]?.node?.time).toBe(
        '2026-10-04T09:00:00Z'
      );
    });
  });

  describe('getStandaloneEventsPromptState', () => {
    test('returns enrollable prompt when at least one event has no denial reason', () => {
      const result = getStandaloneEventsPromptState(
        [
          {
            enrolmentDeniedReason: EnrolmentDeniedReason.RegistrationNotOpen,
            registrationOpensAt: '2099-06-01T07:00:00.000Z',
          },
          {
            enrolmentDeniedReason: null,
            registrationOpensAt: null,
          },
        ],
        i18n.t
      );

      expect(result).toEqual({
        isEnrollable: true,
        promptText: 'Ilmoittautuminen kauden tapahtumiin on alkanut!',
      });
    });

    test('returns registration opening notice when all events are RegistrationNotOpen', () => {
      const result = getStandaloneEventsPromptState(
        [
          {
            enrolmentDeniedReason: EnrolmentDeniedReason.RegistrationNotOpen,
            registrationOpensAt: '2099-06-01T07:00:00.000Z',
          },
        ],
        i18n.t
      );

      expect(result).toEqual({
        isEnrollable: false,
        promptText: 'Ilmoittautuminen alkaa 1.6.2099 klo 10:00',
      });
    });

    test('returns yearly limit notice when all events are denied by yearly limit', () => {
      const result = getStandaloneEventsPromptState(
        [
          {
            enrolmentDeniedReason:
              EnrolmentDeniedReason.YearlyEnrolmentLimitReached,
            registrationOpensAt: null,
          },
        ],
        i18n.t
      );

      expect(result).toEqual({
        isEnrollable: false,
        promptText: 'Vuosittainen ilmoittautumiskiintiö on täynnä.',
      });
    });
  });
});
