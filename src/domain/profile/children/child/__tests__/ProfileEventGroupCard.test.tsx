import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { customRender as render } from '../../../../../common/test/customRender';
import {
  EnrolmentDeniedReason,
  EventParticipantsPerInvite,
} from '../../../../api/generatedTypes/graphql';
import type {
  InternalOrTicketSystemEnrolment,
  UpcomingEventGroup,
} from '../../../../child/types/ChildByIdQueryTypes';
import ProfileEventGroupCard from '../ProfileEventGroupCard';

vi.mock('../../../../event/modal/UnenrolModal', () => ({
  default: () => null,
}));

const mockEnrolment: InternalOrTicketSystemEnrolment = {
  __typename: 'EnrolmentNode',
  id: 'enrolment-1',
  referenceId: 'ref-1',
  occurrence: {
    __typename: 'OccurrenceNode',
    id: 'occ-1',
    time: '2028-09-12T10:00:00.000Z',
    languages: [],
    venue: {
      __typename: 'VenueNode',
      id: 'venue-1',
      name: 'Annantalo',
      address: 'Annankatu 30, Helsinki',
    },
    event: {
      __typename: 'EventNode',
      id: 'event-1',
      name: 'Annantalon taidepaja',
      shortDescription: 'Oma muotokuva',
      duration: 120,
      image: '',
      imageAltText: null,
      participantsPerInvite: EventParticipantsPerInvite.Family,
      eventGroup: null,
    },
  },
};

const createEventGroup = (
  name: string | null,
  enrolmentDeniedReason: EnrolmentDeniedReason | null = null
): UpcomingEventGroup => ({
  __typename: 'EventGroupNode',
  id: 'group-1',
  name,
  shortDescription: null,
  image: '',
  imageAltText: null,
  publishedAt: null,
  invitationMessage: null,
  enrolmentDeniedReason,
  events: { edges: [] },
});

describe('ProfileEventGroupCard', () => {
  it('renders event title as h6 under group h5 when eventGroup.name is present', () => {
    render(
      <ProfileEventGroupCard
        childId="child-1"
        eventGroup={createEventGroup('Kevään tapahtumat')}
        groupEnrolments={[mockEnrolment]}
        publishedEvents={[]}
        onReadInvitationLetter={vi.fn()}
      />
    );

    expect(
      screen.getByRole('heading', { level: 5, name: 'Kevään tapahtumat' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 6, name: 'Annantalon taidepaja' })
    ).toBeInTheDocument();
  });

  it.each([null, '', '   '])(
    'renders event title as h5 when eventGroup.name is %j',
    (name) => {
      render(
        <ProfileEventGroupCard
          childId="child-1"
          eventGroup={createEventGroup(name)}
          groupEnrolments={[mockEnrolment]}
          publishedEvents={[]}
          onReadInvitationLetter={vi.fn()}
        />
      );

      expect(
        screen.getByRole('heading', { level: 5, name: 'Annantalon taidepaja' })
      ).toBeInTheDocument();
      expect(screen.queryByRole('heading', { level: 6 })).not.toBeInTheDocument();
    }
  );

  it('includes childName in the search events link accessible name when provided', () => {
    render(
      <ProfileEventGroupCard
        childId="child-1"
        childName="Arthur"
        eventGroup={createEventGroup('Kevään tapahtumat')}
        groupEnrolments={[]}
        publishedEvents={[]}
        onReadInvitationLetter={vi.fn()}
      />
    );

    expect(
      screen.getByRole('link', { name: 'Etsi tapahtumia: Arthur' })
    ).toHaveAttribute('href', '/events?child=child-1');
  });

  it.each([
    [
      EnrolmentDeniedReason.YearlyEnrolmentLimitReached,
      'Vuosittainen ilmoittautumiskiintiö on täynnä.',
    ],
    [
      EnrolmentDeniedReason.AlreadyJoinedEventGroup,
      'Olet jo ilmoittautunut toiseen tämän kauden tapahtumaan.',
    ],
    [
      EnrolmentDeniedReason.RegistrationNotOpen,
      'Ilmoittautuminen ei ole vielä alkanut',
    ],
  ])(
    'shows denied notice and hides search events link when enrolmentDeniedReason is %s',
    (reason, expectedText) => {
      render(
        <ProfileEventGroupCard
          childId="child-1"
          childName="Arthur"
          eventGroup={createEventGroup('Kevään tapahtumat', reason)}
          groupEnrolments={[]}
          publishedEvents={[]}
          onReadInvitationLetter={vi.fn()}
        />
      );

      expect(screen.getByText(expectedText)).toBeInTheDocument();
      expect(
        screen.queryByRole('link', { name: /etsi tapahtumia/i })
      ).not.toBeInTheDocument();
    }
  );
});
