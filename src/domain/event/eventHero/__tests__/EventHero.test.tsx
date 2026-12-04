import { afterEach, describe, expect, it, vi } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { customRender as render } from '../../../../common/test/customRender';
import { fakeProfile } from '../../../../utils/eventMockDataUtils';
import {
  EnrolmentDeniedReason,
  EventParticipantsPerInvite,
  TicketSystem,
} from '../../../api/generatedTypes/graphql';
import EventHero from '../EventHero';
import * as ProfileContextModule from '../../../profile/hooks/useProfileContext';

describe('EventHero', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });
  const baseEvent = {
    id: 'event-1',
    name: 'Sirkusseikkailu',
    shortDescription: 'Iloista akrobatiaa perheen pienimmille',
    image: null,
    imageAltText: null,
    duration: 60,
    canChildEnroll: true,
  };

  const baseOccurrence = {
    id: 'occ-1',
    time: '2026-10-04T10:00:00Z',
    remainingCapacity: 5,
    languages: [{ alpha3Code: 'fin', name: 'suomi' }],
    venue: {
      id: 'venue-1',
      name: 'Kaapelitehdas',
      address: 'Kaapeliaukio 3',
    },
  };

  it('renders hero title, short description, date, venue, language and badges', () => {
    render(
      <EventHero
        event={baseEvent}
        allOccurrences={[baseOccurrence]}
        childId="child-1"
      />
    );

    expect(screen.getByText('Sirkusseikkailu')).toBeInTheDocument();
    expect(
      screen.getByText('Iloista akrobatiaa perheen pienimmille')
    ).toBeInTheDocument();
    expect(
      screen.getByText('Su 4.10.2026 klo 13:00–14:00')
    ).toBeInTheDocument();
    expect(
      screen.getByText('Kaapelitehdas, Kaapeliaukio 3')
    ).toBeInTheDocument();
    expect(screen.getByText(/Kieli:\s*Suomi/)).toBeInTheDocument();
    expect(screen.queryByText('Esimerkkimerkki 1')).not.toBeInTheDocument();
    expect(screen.queryByText('Esimerkkimerkki 2')).not.toBeInTheDocument();
  });

  it('renders Full, theme path, family event, accessibility, and speechless (zxx) badges with counts', () => {
    render(
      <EventHero
        event={{
          ...baseEvent,
          participantsPerInvite: EventParticipantsPerInvite.Family,
          themePaths: [{ id: 'tp-1', slug: 'tarina', name: 'Tarina' }],
        }}
        allOccurrences={[
          {
            ...baseOccurrence,
            id: 'occ-1',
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
          },
          {
            ...baseOccurrence,
            id: 'occ-2',
            time: '2026-10-11T10:00:00Z',
            remainingCapacity: 1,
            languages: [{ alpha3Code: 'swe', name: 'ruotsi' }],
            accessibilities: [
              {
                id: 'acc-1',
                slug: 'sensory_sensitivity',
                name: 'Aistiherkkyys',
                sortOrder: 1,
              },
            ],
          },
        ]}
        childId="child-1"
      />
    );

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
    expect(sensoryBadge).toHaveTextContent('Aistiherkkyys (2)');
    expect(hearingBadge).toHaveTextContent('Kuulemisen tuki (1)');
    // Verify badges are ordered by backend sortOrder (1 before 4)
    expect(
      Boolean(
        sensoryBadge.compareDocumentPosition(hearingBadge) &
          Node.DOCUMENT_POSITION_FOLLOWING
      )
    ).toBe(true);
    expect(screen.getByTestId('event-badge-speechless')).toHaveTextContent(
      'Sanaton (1)'
    );
  });

  it('renders image when provided', () => {
    render(
      <EventHero
        event={{
          ...baseEvent,
          image: 'https://example.com/sirkus.jpg',
          imageAltText: 'Sirkuskuva',
        }}
        allOccurrences={[baseOccurrence]}
        childId="child-1"
      />
    );

    const img = screen.getByRole('img', { name: 'Sirkuskuva' });
    expect(img).toBeInTheDocument();
    expect(img).toHaveStyle({
      backgroundImage: 'url(https://example.com/sirkus.jpg)',
    });
  });

  it('marks hero background image decorative when imageAltText is missing', () => {
    const { container } = render(
      <EventHero
        event={{
          ...baseEvent,
          image: 'https://example.com/sirkus.jpg',
          imageAltText: null,
        }}
        allOccurrences={[baseOccurrence]}
        childId="child-1"
      />
    );

    expect(screen.queryByRole('img')).not.toBeInTheDocument();
    const bgEl = container.querySelector(
      'div[aria-hidden="true"][style*="sirkus.jpg"]'
    );
    expect(bgEl).toBeInTheDocument();
    expect(bgEl).toHaveStyle({
      backgroundImage: 'url(https://example.com/sirkus.jpg)',
    });
  });

  it('does not render back arrow button', () => {
    render(
      <EventHero
        event={baseEvent}
        allOccurrences={[baseOccurrence]}
        childId="child-1"
      />
    );

    expect(screen.queryByLabelText('Palaa takaisin')).not.toBeInTheDocument();
  });

  it('renders anchor button jumping to occurrences table for multi-occurrence event', async () => {
    const user = userEvent.setup();
    const scrollIntoViewMock = vi.fn();
    const tableElement = document.createElement('div');
    tableElement.id = 'occurrences-table';
    tableElement.scrollIntoView = scrollIntoViewMock;
    document.body.appendChild(tableElement);

    render(
      <EventHero
        event={baseEvent}
        allOccurrences={[
          baseOccurrence,
          { ...baseOccurrence, id: 'occ-2', time: '2026-10-18T10:00:00Z' },
        ]}
        childId="child-1"
      />
    );

    expect(
      screen.getByText('4.10.2026 – 18.10.2026 (2 tapahtuma-aikaa)')
    ).toBeInTheDocument();
    const viewButton = screen.getByRole('button', {
      name: 'Katso tapahtuma-ajat ja ilmoittaudu',
    });
    expect(viewButton).toBeInTheDocument();

    await user.click(viewButton);
    expect(scrollIntoViewMock).toHaveBeenCalledWith({ behavior: 'smooth' });

    document.body.removeChild(tableElement);
  });

  it('renders "Ilmoittautunut" badge, "Peruuta ilmoittautuminen" button, and view all link when enrolled in event', async () => {
    const user = userEvent.setup();
    vi.spyOn(ProfileContextModule, 'useProfileContext').mockReturnValue({
      profile: fakeProfile({
        id: 'profile-1',
        firstName: 'Maija',
        lastName: 'Meikäläinen',
        children: {
          edges: [
            {
              node: {
                id: 'child-1',
                name: 'Emma',
                enrolments: {
                  edges: [
                    {
                      node: {
                        id: 'enrolment-1',
                        occurrence: {
                          id: 'occ-1',
                          time: '2028-10-04T10:00:00Z',
                          event: { id: 'event-1', name: 'Sirkusseikkailu' },
                        },
                      },
                    },
                  ],
                },
              },
            },
          ],
        },
      }),
      refetchProfile: vi.fn(),
      clearProfile: vi.fn(),
      updateProfile: vi.fn(),
      isLoading: false,
      isFetchCalled: true,
    } as any);

    render(
      <EventHero
        event={baseEvent}
        allOccurrences={[
          {
            ...baseOccurrence,
            time: '2028-10-04T10:00:00Z',
          },
        ]}
        childId="child-1"
      />
    );

    expect(screen.getByText('Ilmoittautunut')).toBeInTheDocument();
    const cancelButton = screen.getByRole('button', {
      name: /peruuta ilmoittautuminen tapahtumaan sirkusseikkailu/i,
    });
    expect(cancelButton).toBeInTheDocument();
    expect(cancelButton).toHaveAttribute('aria-haspopup', 'dialog');
    expect(
      screen.getByRole('link', { name: 'Katso kaikki ajankohdat' })
    ).toBeInTheDocument();

    await user.click(cancelButton);
    expect(
      screen.getByRole('dialog', { name: 'Peruuta ilmoittautuminen' })
    ).toBeInTheDocument();
  });

  it('renders "Lunasta salasana" button scrolling to #ticket-system-section for ticket system events', async () => {
    const user = userEvent.setup();
    const scrollIntoViewMock = vi.fn();
    const sectionElement = document.createElement('div');
    sectionElement.id = 'ticket-system-section';
    sectionElement.scrollIntoView = scrollIntoViewMock;
    document.body.appendChild(sectionElement);

    const ticketSystemEvent = {
      ...baseEvent,
      ticketSystem: {
        type: TicketSystem.Ticketmaster,
        childPassword: null,
        url: 'https://ticketmaster.fi/event/123',
      },
    };

    render(
      <EventHero
        event={ticketSystemEvent}
        allOccurrences={[]}
        childId="child-1"
      />
    );

    const claimButton = screen.getByRole('button', {
      name: /lunasta salasana/i,
    });
    expect(claimButton).toBeInTheDocument();
    await user.click(claimButton);
    expect(scrollIntoViewMock).toHaveBeenCalledWith({ behavior: 'smooth' });

    expect(
      screen.queryByRole('button', { name: /peruuta ilmoittautuminen/i })
    ).not.toBeInTheDocument();

    document.body.removeChild(sectionElement);
  });

  it('renders "Ilmoittautunut" badge, "Katso salasana", and external link for enrolled ticket system event', async () => {
    const user = userEvent.setup();
    const scrollIntoViewMock = vi.fn();
    const sectionElement = document.createElement('div');
    sectionElement.id = 'ticket-system-section';
    sectionElement.scrollIntoView = scrollIntoViewMock;
    document.body.appendChild(sectionElement);

    const enrolledTicketSystemEvent = {
      ...baseEvent,
      ticketSystem: {
        type: TicketSystem.Lippupiste,
        childPassword: 'SECRET-CODE-42',
        url: 'https://lippu.fi/event/123',
      },
    };

    render(
      <EventHero
        event={enrolledTicketSystemEvent}
        allOccurrences={[]}
        childId="child-1"
      />
    );

    expect(screen.getByText('Ilmoittautunut')).toBeInTheDocument();
    const viewPasswordButton = screen.getByRole('button', {
      name: /katso salasana/i,
    });
    expect(viewPasswordButton).toBeInTheDocument();
    await user.click(viewPasswordButton);
    expect(scrollIntoViewMock).toHaveBeenCalledWith({ behavior: 'smooth' });

    const externalLink = screen.getByRole('link', {
      name: /jatka ulkoiseen lipunmyyntipalveluun/i,
    });
    expect(externalLink).toHaveAttribute('href', 'https://lippu.fi/event/123');
    expect(
      screen.queryByRole('button', { name: /peruuta ilmoittautuminen/i })
    ).not.toBeInTheDocument();

    document.body.removeChild(sectionElement);
  });

  it('normalizes protocol-less external ticket system URLs in hero link', () => {
    const enrolledEvent = {
      ...baseEvent,
      ticketSystem: {
        type: TicketSystem.Lippupiste,
        childPassword: 'SECRET-CODE-42',
        url: 'www.google.com',
      },
    };

    render(
      <EventHero event={enrolledEvent} allOccurrences={[]} childId="child-1" />
    );

    const externalLink = screen.getByRole('link', {
      name: /jatka ulkoiseen lipunmyyntipalveluun/i,
    });
    expect(externalLink).toHaveAttribute('href', 'https://www.google.com');
  });

  it('hides hero external link for disallowed URL schemes', () => {
    const enrolledEvent = {
      ...baseEvent,
      ticketSystem: {
        type: TicketSystem.Lippupiste,
        childPassword: 'SECRET-CODE-42',
        url: 'javascript:alert(1)',
      },
    };

    render(
      <EventHero event={enrolledEvent} allOccurrences={[]} childId="child-1" />
    );

    expect(
      screen.queryByRole('link', {
        name: /jatka ulkoiseen lipunmyyntipalveluun/i,
      })
    ).not.toBeInTheDocument();
  });

  it('renders "Kauden tapahtuma valittu" badge for sibling event in season group', () => {
    const siblingSeasonEvent = {
      ...baseEvent,
      id: 'sibling-event-2',
      enrolmentDeniedReason: EnrolmentDeniedReason.AlreadyJoinedEventGroup,
    };

    render(
      <EventHero
        event={siblingSeasonEvent}
        allOccurrences={[baseOccurrence]}
        childId="child-1"
      />
    );

    expect(screen.getByTestId('hero-season-enrolled-badge')).toHaveTextContent(
      'Kauden tapahtuma valittu'
    );
  });

  it('renders "Useita tapahtumapaikkoja" and "Kielet: Suomi, Ruotsi" when occurrences span multiple venues and languages', () => {
    const multiOccurrences = [
      baseOccurrence,
      {
        id: 'occ-2',
        time: '2026-10-10T12:00:00Z',
        languages: [{ alpha3Code: 'swe', name: 'ruotsi' }],
        venue: {
          id: 'venue-2',
          name: 'Annantalo',
          address: 'Annankatu 30',
        },
      },
    ];

    render(
      <EventHero
        event={baseEvent}
        allOccurrences={multiOccurrences}
        childId="child-1"
      />
    );

    expect(screen.getByText('Useita tapahtumapaikkoja')).toBeInTheDocument();
    expect(screen.getByText(/Kielet:\s*Suomi,\s*Svenska/)).toBeInTheDocument();
  });
});
