import { describe, expect, it, vi } from 'vitest';
import { fireEvent, screen, waitFor } from '@testing-library/react';

import { customRender as render } from '../../../../common/test/customRender';
import i18n from '../../../../common/translation/i18n/i18nInit';
import EventSearchCard from '../EventSearchCard';
import eventQuery from '../../queries/eventQuery';
import type { AvailableEvent } from '../../types/EventsSearchTypes';
import {
  EnrolmentDeniedReason,
  EventParticipantsPerInvite,
  TicketSystem,
} from '../../../api/generatedTypes/graphql';

describe('EventSearchCard', () => {
  const baseEvent: AvailableEvent = {
    id: 'event-123',
    name: 'Musiikkiseikkailu',
    shortDescription: 'Ihanaa musiikkia koko perheelle',
    image: null,
    imageAltText: null,
    duration: 60,
    enrolmentDeniedReason: null,
    registrationOpensAt: null,
    occurrences: {
      edges: [
        {
          node: {
            id: 'occ-1',
            time: '2026-10-04T10:00:00Z',
            remainingCapacity: 10,
            languages: [{ alpha3Code: 'fin', name: 'suomi' }],
            venue: {
              id: 'venue-1',
              name: 'Annantalo',
              address: 'Annankatu 30',
            },
          },
        },
      ],
    },
  };

  it('renders event details, single occurrence time, venue, and action link', () => {
    render(<EventSearchCard childId="child-1" event={baseEvent} />);

    expect(screen.getByText('Musiikkiseikkailu')).toBeInTheDocument();
    expect(
      screen.getByText('Ihanaa musiikkia koko perheelle')
    ).toBeInTheDocument();
    expect(screen.getByText('Su 4.10.2026 klo 13:00–14:00')).toBeInTheDocument();
    expect(screen.getByText('Annantalo, Annankatu 30')).toBeInTheDocument();
    expect(screen.getByText(/Kieli:\s*Suomi/)).toBeInTheDocument();
    expect(screen.queryByText('Esimerkkimerkki 1')).not.toBeInTheDocument();
    expect(screen.queryByText('Esimerkkimerkki 2')).not.toBeInTheDocument();

    const actionLink = screen.getByRole('link', {
      name: 'Lue lisää: Musiikkiseikkailu',
    });
    expect(actionLink).toHaveAttribute(
      'href',
      '/profile/child/child-1/event/event-123'
    );
  });

  it('renders date range and count when event has multiple upcoming occurrences', () => {
    const multiEvent: AvailableEvent = {
      ...baseEvent,
      occurrences: {
        edges: [
          baseEvent.occurrences.edges[0],
          {
            node: {
              id: 'occ-2',
              time: '2026-10-12T10:00:00Z',
              remainingCapacity: 5,
              languages: [{ alpha3Code: 'swe', name: 'ruotsi' }],
              venue: {
                id: 'venue-2',
                name: 'Oodi',
                address: 'Töölönlahdenkatu 4',
              },
            },
          },
        ],
      },
    };

    render(<EventSearchCard childId="child-1" event={multiEvent} />);

    expect(screen.getByText(/4\.10\.2026 – 12\.10\.2026/)).toBeInTheDocument();
    expect(screen.getByText(/2 tapahtuma-aikaa/)).toBeInTheDocument();
    expect(screen.getByText('Useita tapahtumapaikkoja')).toBeInTheDocument();
    expect(screen.getByText(/Kielet:\s*Suomi,\s*Svenska/)).toBeInTheDocument();
  });

  it('renders Full, theme path, family event, accessibility, and speechless (zxx) badges without counts', () => {
    const richEvent: AvailableEvent = {
      ...baseEvent,
      participantsPerInvite: EventParticipantsPerInvite.Family,
      themePaths: [{ id: 'tp-1', slug: 'tarina', name: 'Tarina' }],
      occurrences: {
        edges: [
          {
            node: {
              id: 'occ-1',
              time: '2026-10-04T10:00:00Z',
              remainingCapacity: 0,
              languages: [
                { alpha3Code: 'fin', name: 'suomi' },
                { alpha3Code: 'zxx', name: 'Sanaton' },
              ],
              accessibilities: [
                {
                  id: 'acc-2',
                  slug: 'hearing',
                  name: 'Kuulemisen tuki',
                  sortOrder: 4,
                },
                {
                  id: 'acc-1',
                  slug: 'sensory_sensitivity',
                  name: 'Aistiherkkyys',
                  sortOrder: 1,
                },
              ],
              venue: {
                id: 'venue-1',
                name: 'Annantalo',
                address: 'Annankatu 30',
              },
            },
          },
        ],
      },
    };

    render(<EventSearchCard childId="child-1" event={richEvent} />);

    expect(screen.getByTestId('event-badge-full')).toHaveTextContent('Täynnä');
    expect(
      screen.getByTestId('event-badge-theme-path-tarina')
    ).toHaveTextContent('Teemapolku: Tarina');
    expect(screen.getByTestId('event-badge-family')).toHaveTextContent(
      'Perhetapahtuma'
    );
    const sensoryBadge = screen.getByTestId(
      'event-badge-accessibility-sensory_sensitivity'
    );
    const hearingBadge = screen.getByTestId(
      'event-badge-accessibility-hearing'
    );
    expect(sensoryBadge).toHaveTextContent('Aistiherkkyys');
    expect(hearingBadge).toHaveTextContent('Kuulemisen tuki');
    expect(
      Boolean(
        sensoryBadge.compareDocumentPosition(hearingBadge) &
          Node.DOCUMENT_POSITION_FOLLOWING
      )
    ).toBe(true);
    expect(screen.getByTestId('event-badge-speechless')).toHaveTextContent(
      'Sanaton'
    );
    expect(
      screen.queryByText(/Aistiherkkyys \(\d+\)/)
    ).not.toBeInTheDocument();
    expect(screen.queryByText(/Sanaton \(\d+\)/)).not.toBeInTheDocument();
    expect(screen.getByText(/Kielet:\s*Suomi,\s*Sanaton/)).toBeInTheDocument();
  });

  it('renders registration opening notice when registration is not open and registrationOpensAt is in future', () => {
    const registrationNotOpenEvent: AvailableEvent = {
      ...baseEvent,
      enrolmentDeniedReason: EnrolmentDeniedReason.RegistrationNotOpen,
      registrationOpensAt: '2099-06-01T07:00:00Z',
    };

    render(<EventSearchCard childId="child-1" event={registrationNotOpenEvent} />);

    expect(
      screen.getByText('Ilmoittautuminen alkaa 1.6.2099 klo 10:00')
    ).toBeInTheDocument();
  });

  it('renders generic not-opened-yet notice when registration is not open without opening time', () => {
    const registrationNotOpenEvent: AvailableEvent = {
      ...baseEvent,
      enrolmentDeniedReason: EnrolmentDeniedReason.RegistrationNotOpen,
      registrationOpensAt: null,
    };

    render(<EventSearchCard childId="child-1" event={registrationNotOpenEvent} />);

    expect(
      screen.getByText('Ilmoittautuminen ei ole vielä alkanut')
    ).toBeInTheDocument();
  });

  it('retains active locale prefix in detailsUrl for non-default languages', async () => {
    await i18n.changeLanguage('sv');
    try {
      render(<EventSearchCard childId="child-1" event={baseEvent} />);

      const actionLink = screen.getByRole('link');
      expect(actionLink).toHaveAttribute(
        'href',
        '/sv/profile/child/child-1/event/event-123'
      );
    } finally {
      await i18n.changeLanguage('fi');
    }
  });

  it('renders provider badge for external ticket system event with no occurrences', () => {
    const ticketSystemEvent: AvailableEvent = {
      ...baseEvent,
      ticketSystem: {
        type: TicketSystem.Ticketmaster,
      },
      occurrences: {
        edges: [],
      },
    };

    render(<EventSearchCard childId="child-1" event={ticketSystemEvent} />);

    expect(screen.getByText('Ticketmaster')).toBeInTheDocument();
    expect(screen.getByText('Musiikkiseikkailu')).toBeInTheDocument();
  });

  it('renders enrolled badge and notice when child is already enrolled in this event', () => {
    const enrolledEvent: AvailableEvent = {
      ...baseEvent,
      enrolmentDeniedReason: EnrolmentDeniedReason.AlreadyJoinedEvent,
    };

    render(<EventSearchCard childId="child-1" event={enrolledEvent} />);

    expect(screen.getByText('Ilmoittautunut')).toBeInTheDocument();
    expect(
      screen.getByText('Olet jo ilmoittautunut tähän tapahtumaan.')
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Lue lisää: Musiikkiseikkailu' })
    ).toBeInTheDocument();
  });

  it('renders season enrolled badge and notice when child is enrolled in a sibling event of the season', () => {
    const siblingEvent: AvailableEvent = {
      ...baseEvent,
      enrolmentDeniedReason: EnrolmentDeniedReason.AlreadyJoinedEventGroup,
    };

    render(<EventSearchCard childId="child-1" event={siblingEvent} />);

    expect(screen.getByText('Kauden tapahtuma valittu')).toBeInTheDocument();
    expect(
      screen.getByText(
        'Olet jo ilmoittautunut toiseen tämän kauden tapahtumaan.'
      )
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Lue lisää: Musiikkiseikkailu' })
    ).toBeInTheDocument();
  });

  it('renders yearly limit reached notice when child reached yearly limit', () => {
    const limitReachedEvent: AvailableEvent = {
      ...baseEvent,
      enrolmentDeniedReason: EnrolmentDeniedReason.YearlyEnrolmentLimitReached,
    };

    render(<EventSearchCard childId="child-1" event={limitReachedEvent} />);

    expect(
      screen.getByText('Vuosittainen ilmoittautumiskiintiö on täynnä.')
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Lue lisää: Musiikkiseikkailu' })
    ).toBeInTheDocument();
  });

  it('renders enrolled badge and notice for external ticket system event with childPassword even if backend returns YearlyEnrolmentLimitReached', () => {
    const enrolledTicketmasterEvent: AvailableEvent = {
      ...baseEvent,
      ticketSystem: {
        type: TicketSystem.Ticketmaster,
        childPassword: 'SECRET-CODE-123',
      },
      enrolmentDeniedReason: EnrolmentDeniedReason.YearlyEnrolmentLimitReached,
    };

    render(
      <EventSearchCard childId="child-1" event={enrolledTicketmasterEvent} />
    );

    expect(screen.getByText('Ilmoittautunut')).toBeInTheDocument();
    expect(
      screen.getByText('Olet jo ilmoittautunut tähän tapahtumaan.')
    ).toBeInTheDocument();
    expect(
      screen.queryByText('Vuosittainen ilmoittautumiskiintiö on täynnä.')
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Lue lisää: Musiikkiseikkailu' })
    ).toBeInTheDocument();
  });

  it('uses empty decorative alt attribute on card image when imageAltText is null', () => {
    render(
      <EventSearchCard
        childId="child-1"
        event={{
          ...baseEvent,
          image: 'https://example.com/music.jpg',
          imageAltText: null,
        }}
      />
    );

    const img = screen.getByRole('presentation');
    expect(img).toHaveAttribute('src', 'https://example.com/music.jpg');
    expect(img).toHaveAttribute('alt', '');
  });

  it.each([
    ['mouseEnter', (el: HTMLElement) => fireEvent.mouseEnter(el)],
    ['focus', (el: HTMLElement) => fireEvent.focus(el)],
    ['touchStart', (el: HTMLElement) => fireEvent.touchStart(el)],
  ])(
    'prefetches eventQuery on %s of the read more link and deduplicates via cache-first',
    async (_triggerName, trigger) => {
      const prefetchResult = vi.fn().mockReturnValue({
        data: {
          event: null,
        },
      });

      render(<EventSearchCard childId="child-1" event={baseEvent} />, [
        {
          request: {
            query: eventQuery,
            variables: { id: 'event-123', childId: 'child-1' },
          },
          maxUsageCount: Infinity,
          result: prefetchResult,
        },
      ]);

      const link = screen.getByRole('link', {
        name: 'Lue lisää: Musiikkiseikkailu',
      });

      trigger(link);

      await waitFor(() => {
        expect(prefetchResult).toHaveBeenCalledTimes(1);
      });

      // Subsequent interactions should hit cache-first without duplicate network calls
      fireEvent.mouseEnter(link);
      fireEvent.focus(link);
      fireEvent.touchStart(link);
      expect(prefetchResult).toHaveBeenCalledTimes(1);
    }
  );
});
