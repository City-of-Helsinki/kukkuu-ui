import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { screen, act, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { faker } from '@faker-js/faker';

import { customRender as render } from '../../../../common/test/customRender';
import i18n from '../../../../common/translation/i18n/i18nInit';
import EventOccurrencesTable, {
  EventOccurrencesTableEvent,
  EventOccurrencesTableOccurrence,
} from '../EventOccurrencesTable';
import {
  EnrolmentDeniedReason,
  TicketSystem,
} from '../../../api/generatedTypes/graphql';

const useMediaQueryLessThanMock = vi.fn().mockReturnValue(false);

vi.mock('hds-react', async (importOriginal) => {
  const actual = await importOriginal<typeof import('hds-react')>();
  return {
    ...actual,
    useMediaQueryLessThan: (breakpoint: string) =>
      useMediaQueryLessThanMock(breakpoint),
  };
});

describe('EventOccurrencesTable', () => {
  beforeEach(() => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    vi.setSystemTime(new Date('2026-09-01T10:00:00Z'));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  const testVenueName = faker.company.name();
  const testVenueAddress = faker.location.streetAddress();

  const baseEvent: EventOccurrencesTableEvent = {
    id: 'event-1',
    name: faker.lorem.words(3),
    duration: 90,
    capacityPerOccurrence: 120,
    enrolmentDeniedReason: null,
    registrationOpensAt: null,
  };

  const baseOccurrences: EventOccurrencesTableOccurrence[] = [
    {
      id: 'occ-1',
      time: '2026-09-14T15:30:00Z', // 18:30 in Helsinki
      remainingCapacity: 66,
      venue: {
        id: 'venue-1',
        name: testVenueName,
        address: testVenueAddress,
      },
    },
    {
      id: 'occ-2',
      time: '2026-09-22T15:30:00Z',
      remainingCapacity: 0,
      childHasFreeSpotNotificationSubscription: false,
      venue: {
        id: 'venue-1',
        name: testVenueName,
        address: testVenueAddress,
      },
    },
    {
      id: 'occ-3',
      time: '2026-10-28T15:30:00Z',
      remainingCapacity: 0,
      childHasFreeSpotNotificationSubscription: true,
      venue: {
        id: 'venue-1',
        name: testVenueName,
        address: testVenueAddress,
      },
    },
  ];

  it('renders desktop table and does not render mobile accordions on large viewports (>= 992px)', () => {
    useMediaQueryLessThanMock.mockReturnValue(false);

    render(
      <EventOccurrencesTable
        event={baseEvent}
        occurrences={baseOccurrences}
        childId="child-1"
        onEnrol={vi.fn()}
        onSubscribe={vi.fn()}
        onUnsubscribe={vi.fn()}
      />
    );

    // Table is rendered on desktop
    expect(screen.getByRole('table')).toBeInTheDocument();
    expect(screen.getAllByRole('row').length).toBeGreaterThan(1);

    // Mobile accordions are NOT rendered on desktop; table wrapper does not duplicate the outer section region landmark
    expect(screen.queryByRole('region')).not.toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: /Ma 14\.9\.2026 •/ })
    ).not.toBeInTheDocument();

    // Headers
    expect(screen.getByText('Ajankohta')).toBeInTheDocument();
    expect(screen.getByText('Paikan nimi')).toBeInTheDocument();
    expect(screen.getByText('Kielet')).toBeInTheDocument();
    expect(screen.getByText('Erityishuomiot')).toHaveClass('visually-hidden');
    expect(screen.getByText('Paikkoja jäljellä')).toBeInTheDocument();
    expect(screen.getByText('Toiminto')).toHaveClass('visually-hidden');

    // Occ-1: Available spots
    expect(screen.getByText('Ma 14.9.2026 klo 18:30')).toBeInTheDocument();
    expect(
      screen.getAllByRole('button', {
        name: `${testVenueName}, näytä paikan tiedot. Avaa valintaikkunan.`,
      })
    ).toHaveLength(3);
    expect(screen.getByText('66')).toBeInTheDocument();

    const enrolButtons = screen.getAllByRole('button', {
      name: /^Ilmoittaudu, /i,
    });
    expect(enrolButtons).toHaveLength(1);
    expect(enrolButtons[0]).toHaveAttribute('aria-haspopup', 'dialog');
  });

  it('renders "Täynnä" badge and notification buttons for full occurrences', () => {
    render(
      <EventOccurrencesTable
        event={baseEvent}
        occurrences={baseOccurrences}
        childId="child-1"
        onEnrol={vi.fn()}
        onSubscribe={vi.fn()}
        onUnsubscribe={vi.fn()}
      />
    );

    // Badges
    const fullBadges = screen.getAllByText('Täynnä');
    expect(fullBadges).toHaveLength(2);

    // Subscribe and unsubscribe buttons
    expect(
      screen.getByRole('button', { name: /^Tilaa ilmoitus, /i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /^Peruuta ilmoitus, /i })
    ).toBeInTheDocument();
  });

  it('calls onEnrol when enrol button is clicked', async () => {
    const user = userEvent.setup();
    const handleEnrol = vi.fn();
    render(
      <EventOccurrencesTable
        event={baseEvent}
        occurrences={baseOccurrences}
        childId="child-1"
        onEnrol={handleEnrol}
        onSubscribe={vi.fn()}
        onUnsubscribe={vi.fn()}
      />
    );

    const enrolButton = screen.getByRole('button', { name: /^Ilmoittaudu, /i });
    await user.click(enrolButton);

    expect(handleEnrol).toHaveBeenCalledWith(baseOccurrences[0]);
  });

  it('calls onSubscribe and onUnsubscribe respectively', async () => {
    const user = userEvent.setup();
    const handleSubscribe = vi.fn();
    const handleUnsubscribe = vi.fn();

    render(
      <EventOccurrencesTable
        event={baseEvent}
        occurrences={baseOccurrences}
        childId="child-1"
        onEnrol={vi.fn()}
        onSubscribe={handleSubscribe}
        onUnsubscribe={handleUnsubscribe}
      />
    );

    await user.click(
      screen.getByRole('button', { name: /^Tilaa ilmoitus, /i })
    );
    expect(handleSubscribe).toHaveBeenCalledWith(baseOccurrences[1]);

    await user.click(
      screen.getByRole('button', { name: /^Peruuta ilmoitus, /i })
    );
    expect(handleUnsubscribe).toHaveBeenCalledWith(baseOccurrences[2]);
  });

  it('renders disabled buttons when child cannot enroll', () => {
    render(
      <EventOccurrencesTable
        event={{
          ...baseEvent,
          enrolmentDeniedReason: EnrolmentDeniedReason.RegistrationNotOpen,
        }}
        occurrences={baseOccurrences}
        childId="child-1"
        onEnrol={vi.fn()}
        onSubscribe={vi.fn()}
        onUnsubscribe={vi.fn()}
      />
    );

    const buttons = screen.getAllByRole('button', { name: 'Ilmoittaudu' });
    expect(buttons).toHaveLength(3);
    buttons.forEach((btn) => expect(btn).toBeDisabled());
  });

  it('renders disabled buttons when enrolmentDeniedReason is undefined', () => {
    render(
      <EventOccurrencesTable
        event={{
          ...baseEvent,
          enrolmentDeniedReason: undefined,
        }}
        occurrences={baseOccurrences}
        childId="child-1"
        onEnrol={vi.fn()}
        onSubscribe={vi.fn()}
        onUnsubscribe={vi.fn()}
      />
    );

    const buttons = screen.getAllByRole('button', { name: 'Ilmoittaudu' });
    expect(buttons).toHaveLength(3);
    buttons.forEach((btn) => expect(btn).toBeDisabled());
  });

  it('renders link for external ticket system occurrences', () => {
    const externalOccurrence: EventOccurrencesTableOccurrence = {
      id: 'occ-ext',
      time: '2026-10-15T12:00:00Z',
      remainingCapacity: 50,
      ticketSystem: {
        type: TicketSystem.Ticketmaster,
        url: 'https://ticketmaster.example/event',
      },
    };

    render(
      <EventOccurrencesTable
        event={baseEvent}
        occurrences={[externalOccurrence]}
        childId="child-1"
        onEnrol={vi.fn()}
        onSubscribe={vi.fn()}
        onUnsubscribe={vi.fn()}
      />
    );

    const link = screen.getByRole('link', { name: /^Ilmoittaudu, /i });
    expect(link).toHaveAttribute(
      'href',
      '/profile/child/child-1/event/event-1/redirect'
    );
  });

  it('retains active locale prefix in external redirect URL for non-default languages', async () => {
    const externalOccurrence: EventOccurrencesTableOccurrence = {
      id: 'occ-ext',
      time: '2026-10-15T12:00:00Z',
      remainingCapacity: 50,
      ticketSystem: {
        type: TicketSystem.Ticketmaster,
        url: 'https://ticketmaster.example/event',
      },
    };

    await act(async () => {
      await i18n.changeLanguage('sv');
    });
    try {
      render(
        <EventOccurrencesTable
          event={baseEvent}
          occurrences={[externalOccurrence]}
          childId="child-1"
          onEnrol={vi.fn()}
          onSubscribe={vi.fn()}
          onUnsubscribe={vi.fn()}
        />
      );

      const link = screen.getByRole('link');
      expect(link).toHaveAttribute(
        'href',
        '/sv/profile/child/child-1/event/event-1/redirect'
      );
    } finally {
      await act(async () => {
        await i18n.changeLanguage('fi');
      });
    }
  });

  it('renders link when ticket system is defined at event level', () => {
    const eventWithExternalTicketSystem: EventOccurrencesTableEvent = {
      ...baseEvent,
      ticketSystem: {
        type: TicketSystem.Lippupiste,
        url: 'https://lippu.fi/event',
      },
    };
    const occWithoutTicketSystem: EventOccurrencesTableOccurrence = {
      id: 'occ-no-ts',
      time: '2026-10-15T12:00:00Z',
      remainingCapacity: 50,
      ticketSystem: null,
    };

    render(
      <EventOccurrencesTable
        event={eventWithExternalTicketSystem}
        occurrences={[occWithoutTicketSystem]}
        childId="child-1"
        onEnrol={vi.fn()}
        onSubscribe={vi.fn()}
        onUnsubscribe={vi.fn()}
      />
    );

    const link = screen.getByRole('link', { name: /^Ilmoittaudu, /i });
    expect(link).toHaveAttribute(
      'href',
      '/profile/child/child-1/event/event-1/redirect'
    );
  });

  it('falls back to remaining count when capacityPerOccurrence is undefined', () => {
    render(
      <EventOccurrencesTable
        event={{ ...baseEvent, capacityPerOccurrence: null }}
        occurrences={[baseOccurrences[0]]}
        childId="child-1"
        onEnrol={vi.fn()}
        onSubscribe={vi.fn()}
        onUnsubscribe={vi.fn()}
      />
    );

    expect(screen.getByText('66')).toBeInTheDocument();
  });

  it('renders empty message when occurrences array is empty', () => {
    render(
      <EventOccurrencesTable
        event={baseEvent}
        occurrences={[]}
        childId="child-1"
        onEnrol={vi.fn()}
        onSubscribe={vi.fn()}
        onUnsubscribe={vi.fn()}
      />
    );

    expect(
      screen.getByText('Ei tulevia tapahtuma-aikoja saatavilla.')
    ).toBeInTheDocument();
  });

  it('renders "Katso tiedot" for enrolled occurrence and disabled buttons for other occurrences', async () => {
    const user = userEvent.setup();
    const onCancel = vi.fn();
    render(
      <EventOccurrencesTable
        event={baseEvent}
        occurrences={baseOccurrences}
        childId="child-1"
        enrolledOccurrenceId="occ-1"
        onEnrol={vi.fn()}
        onCancelEnrolment={onCancel}
        onSubscribe={vi.fn()}
        onUnsubscribe={vi.fn()}
      />
    );

    const cancelButton = screen.getByRole('button', {
      name: /^Katso tiedot, /i,
    });
    expect(cancelButton).toBeInTheDocument();
    expect(cancelButton).toHaveAttribute('aria-haspopup', 'dialog');

    await user.click(cancelButton);
    expect(onCancel).toHaveBeenCalledWith(
      expect.objectContaining({ id: 'occ-1' })
    );

    // Other rows should have disabled buttons
    const disabledButtons = screen.getAllByRole('button', {
      name: /ilmoittautunut toiseen aikaan/i,
    });
    expect(disabledButtons).toHaveLength(2);
    expect(disabledButtons[0]).toBeDisabled();
  });

  it('exposes compound components (DesktopTable, Row, Cell, ActionButton, Accordion, AccordionItem)', () => {
    expect(EventOccurrencesTable.DesktopTable).toBeDefined();
    expect(EventOccurrencesTable.Row).toBeDefined();
    expect(EventOccurrencesTable.Cell).toBeDefined();
    expect(EventOccurrencesTable.ActionButton).toBeDefined();
    expect(EventOccurrencesTable.Accordion).toBeDefined();
    expect(EventOccurrencesTable.AccordionItem).toBeDefined();

    render(
      <table>
        <tbody>
          <EventOccurrencesTable.Row
            occurrence={baseOccurrences[0]}
            event={baseEvent}
            childId="child-1"
            formatCapacityText={() => '66'}
            onEnrol={vi.fn()}
            onSubscribe={vi.fn()}
            onUnsubscribe={vi.fn()}
          />
        </tbody>
      </table>
    );

    expect(screen.getByText('Ma 14.9.2026 klo 18:30')).toBeInTheDocument();
  });

  it('synchronizes custom columns between headers and row cells', () => {
    const customColumns = [
      {
        id: 'dateTime' as const,
        header: 'Custom Date Header',
      },
      {
        id: 'capacity' as const,
        header: 'Custom Spots Header',
      },
    ];

    render(
      <EventOccurrencesTable
        event={baseEvent}
        occurrences={[baseOccurrences[0]]}
        childId="child-1"
        columns={customColumns}
        onEnrol={vi.fn()}
        onSubscribe={vi.fn()}
        onUnsubscribe={vi.fn()}
      />
    );

    expect(screen.getByText('Custom Date Header')).toBeInTheDocument();
    expect(screen.getByText('Custom Spots Header')).toBeInTheDocument();
    expect(screen.queryByText('Kellonaika')).not.toBeInTheDocument();
    expect(screen.queryByText('Toiminto')).not.toBeInTheDocument();

    const rows = screen.getAllByRole('row');
    expect(within(rows[1]).getAllByRole('rowheader')).toHaveLength(1);
    expect(within(rows[1]).getAllByRole('cell')).toHaveLength(1);
  });

  it('renders venue info icon conditionally and calls onVenueInfoClick when clicked', async () => {
    const user = userEvent.setup();
    const handleVenueInfoClick = vi.fn();
    const detailedVenue = {
      id: 'venue-detailed',
      name: faker.company.name(),
      address: faker.location.streetAddress(),
      description: faker.lorem.sentence(),
    };
    const occurrenceWithDetailedVenue: EventOccurrencesTableOccurrence = {
      id: 'occ-venue-details',
      time: '2026-09-14T15:30:00Z',
      remainingCapacity: 20,
      venue: detailedVenue,
    };

    render(
      <EventOccurrencesTable
        event={baseEvent}
        occurrences={[occurrenceWithDetailedVenue]}
        childId="child-1"
        onEnrol={vi.fn()}
        onSubscribe={vi.fn()}
        onUnsubscribe={vi.fn()}
        onVenueInfoClick={handleVenueInfoClick}
      />
    );

    const infoBtn = screen.getByRole('button', {
      name: `${detailedVenue.name}, näytä paikan tiedot. Avaa valintaikkunan.`,
    });
    expect(infoBtn).toBeInTheDocument();
    expect(infoBtn).toHaveAttribute('aria-haspopup', 'dialog');
    await user.click(infoBtn);
    expect(handleVenueInfoClick).toHaveBeenCalledWith(
      occurrenceWithDetailedVenue.venue
    );
  });

  it('renders mobile HDS accordions and does not render table when viewport is below large breakpoint (< 992px)', () => {
    useMediaQueryLessThanMock.mockReturnValue(true);

    try {
      render(
        <EventOccurrencesTable
          event={baseEvent}
          occurrences={baseOccurrences}
          childId="child-1"
          onEnrol={vi.fn()}
          onSubscribe={vi.fn()}
          onUnsubscribe={vi.fn()}
        />
      );

      expect(useMediaQueryLessThanMock).toHaveBeenCalledWith('l');

      // Table is NOT rendered on mobile
      expect(screen.queryByRole('table')).not.toBeInTheDocument();
      expect(screen.queryAllByRole('row')).toHaveLength(0);

      // First available occurrence (occ-1) is initially expanded
      const occ1AccordionButton = screen.getByRole('button', {
        name: /Ma 14\.9\.2026/i,
        expanded: true,
      });
      expect(occ1AccordionButton).toBeInTheDocument();

      // Subsequent occurrences (occ-2) are collapsed
      const occ2AccordionButton = screen.getByRole('button', {
        name: /Ti 22\.9\.2026/i,
        expanded: false,
      });
      expect(occ2AccordionButton).toBeInTheDocument();

      // Content inside expanded accordion is accessible
      expect(
        screen.getByRole('button', { name: /^Ilmoittaudu, /i })
      ).toBeInTheDocument();
      const closeButton = screen.getByRole('button', { name: /^Sulje/i });
      expect(closeButton).toBeInTheDocument();
      expect(closeButton).toHaveAttribute(
        'aria-label',
        'Sulje Ma 14.9.2026 klo 18:30'
      );
      expect(closeButton.getAttribute('aria-label')).not.toContain(
        '[object Object]'
      );
    } finally {
      useMediaQueryLessThanMock.mockReturnValue(false);
    }
  });

  it('omits remaining spots count in mobile accordion when remainingCapacity is null', () => {
    useMediaQueryLessThanMock.mockReturnValue(true);

    try {
      const occurrenceWithNullCapacity: EventOccurrencesTableOccurrence = {
        ...baseOccurrences[0],
        remainingCapacity: null,
      };

      render(
        <EventOccurrencesTable
          event={baseEvent}
          occurrences={[occurrenceWithNullCapacity]}
          childId="child-1"
          onEnrol={vi.fn()}
          onSubscribe={vi.fn()}
          onUnsubscribe={vi.fn()}
        />
      );

      const accordionButton = screen.getByRole('button', {
        name: /Ma 14\.9\.2026/i,
        expanded: true,
      });
      expect(accordionButton).toBeInTheDocument();
      expect(accordionButton.textContent?.toLowerCase()).not.toContain(
        'paikkoja jäljellä'
      );
    } finally {
      useMediaQueryLessThanMock.mockReturnValue(false);
    }
  });

  it('shows full badge in mobile accordion when remainingCapacity is 1 (fewer than minimum 2 seats)', () => {
    useMediaQueryLessThanMock.mockReturnValue(true);

    try {
      const occurrenceWithOneSpot: EventOccurrencesTableOccurrence = {
        ...baseOccurrences[0],
        remainingCapacity: 1,
      };

      render(
        <EventOccurrencesTable
          event={baseEvent}
          occurrences={[occurrenceWithOneSpot]}
          childId="child-1"
          onEnrol={vi.fn()}
          onSubscribe={vi.fn()}
          onUnsubscribe={vi.fn()}
        />
      );

      const accordionButton = screen.getByRole('button', {
        name: /Täynnä/i,
      });
      expect(accordionButton).toBeInTheDocument();
    } finally {
      useMediaQueryLessThanMock.mockReturnValue(false);
    }
  });

  it('renders accessibility icon with sorted tooltip items for occurrences with AccessibilityNode entries', async () => {
    const user = userEvent.setup();
    const occurrenceWithAccessibilities: EventOccurrencesTableOccurrence = {
      ...baseOccurrences[0],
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
    };

    render(
      <EventOccurrencesTable
        event={baseEvent}
        occurrences={[occurrenceWithAccessibilities]}
        childId="child-1"
        onEnrol={vi.fn()}
        onSubscribe={vi.fn()}
        onUnsubscribe={vi.fn()}
      />
    );

    const accessibilityButton = screen.getByRole('button', {
      name: 'Näytä saavutettavuustiedot',
    });
    await user.click(accessibilityButton);

    const tooltip = await screen.findByRole('tooltip');
    const items = Array.from(tooltip.querySelectorAll('li')).map(
      (li) => li.textContent
    );
    expect(items).toEqual(['Aistiherkkyys', 'Kuulemisen tuki']);
  });

  it('renders past occurrences as non-interactive grey rows with "Tapahtuma päättynyt" and preserves "Ilmoittautunut" badge on desktop', () => {
    // 2026-09-14T15:30Z + 90min = 17:00Z; setting now to 2026-09-15 makes occ-1 past while occ-2 & occ-3 remain upcoming
    vi.setSystemTime(new Date('2026-09-15T10:00:00Z'));
    useMediaQueryLessThanMock.mockReturnValue(false);

    render(
      <EventOccurrencesTable
        event={baseEvent}
        occurrences={baseOccurrences}
        childId="child-1"
        enrolledOccurrenceId="occ-1"
        onEnrol={vi.fn()}
        onSubscribe={vi.fn()}
        onUnsubscribe={vi.fn()}
      />
    );

    const table = screen.getByRole('table');
    expect(table).toHaveAccessibleDescription(
      'Taulukko sisältää myös menneitä tapahtuma-aikoja, joihin ei voi enää ilmoittautua.'
    );

    const rows = screen.getAllByRole('row');
    const pastRow = rows[1];

    // Row header immediately announces date/time, enrolled status, and ended status
    expect(
      within(pastRow).getByRole('rowheader', {
        name: 'Ma 14.9.2026 klo 18:30, ilmoittautunut, tapahtuma päättynyt',
      })
    ).toBeInTheDocument();

    // Upcoming rows announce that the child is enrolled in another occurrence
    expect(
      within(rows[2]).getByRole('rowheader', {
        name: 'Ti 22.9.2026 klo 18:30, ilmoittautunut toiseen aikaan',
      })
    ).toBeInTheDocument();

    // Past enrolled row keeps the "Ilmoittautunut" badge and replaces action button with "Tapahtuma päättynyt"
    expect(within(pastRow).getByText('Ilmoittautunut')).toBeInTheDocument();
    expect(
      within(pastRow).getByText('Tapahtuma päättynyt')
    ).toBeInTheDocument();
    // Zero interactive buttons/links in the past row so Tab skips past rows
    expect(within(pastRow).queryAllByRole('button')).toHaveLength(0);
    expect(within(pastRow).queryAllByRole('link')).toHaveLength(0);
  });

  it('renders "–" with screen-reader fallback in remaining spots column for non-enrolled past occurrences on desktop', () => {
    vi.setSystemTime(new Date('2026-09-15T10:00:00Z'));
    useMediaQueryLessThanMock.mockReturnValue(false);

    render(
      <EventOccurrencesTable
        event={baseEvent}
        occurrences={[baseOccurrences[0]]}
        childId="child-1"
        onEnrol={vi.fn()}
        onSubscribe={vi.fn()}
        onUnsubscribe={vi.fn()}
      />
    );

    const pastRow = screen.getAllByRole('row')[1];
    expect(
      within(pastRow).getByRole('rowheader', {
        name: 'Ma 14.9.2026 klo 18:30, tapahtuma päättynyt',
      })
    ).toBeInTheDocument();
    expect(
      within(pastRow).getByText('Tapahtuma päättynyt')
    ).toBeInTheDocument();
    expect(within(pastRow).queryByText('66')).not.toBeInTheDocument();
    const capacityCell = within(pastRow).getAllByRole('cell')[3];
    const dash = within(capacityCell).getByText('–');
    expect(dash).toHaveAttribute('aria-hidden', 'true');
    expect(within(capacityCell).getByText('Ei saatavilla')).toHaveClass(
      'visually-hidden'
    );
    expect(within(pastRow).queryAllByRole('button')).toHaveLength(0);
  });

  it('exposes rowheader status summaries for available, full, enrolled, and denied upcoming rows', () => {
    useMediaQueryLessThanMock.mockReturnValue(false);

    const { rerender } = render(
      <EventOccurrencesTable
        event={baseEvent}
        occurrences={baseOccurrences}
        childId="child-1"
        onEnrol={vi.fn()}
        onSubscribe={vi.fn()}
        onUnsubscribe={vi.fn()}
      />
    );

    expect(
      screen.getByRole('rowheader', {
        name: 'Ma 14.9.2026 klo 18:30, voi ilmoittautua',
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('rowheader', {
        name: 'Ti 22.9.2026 klo 18:30, täynnä',
      })
    ).toBeInTheDocument();

    rerender(
      <EventOccurrencesTable
        event={baseEvent}
        occurrences={baseOccurrences}
        childId="child-1"
        enrolledOccurrenceId="occ-1"
        onEnrol={vi.fn()}
        onSubscribe={vi.fn()}
        onUnsubscribe={vi.fn()}
      />
    );

    expect(
      screen.getByRole('rowheader', {
        name: 'Ma 14.9.2026 klo 18:30, ilmoittautunut',
      })
    ).toBeInTheDocument();

    rerender(
      <EventOccurrencesTable
        event={{
          ...baseEvent,
          enrolmentDeniedReason: EnrolmentDeniedReason.RegistrationNotOpen,
        }}
        occurrences={[baseOccurrences[0]]}
        childId="child-1"
        onEnrol={vi.fn()}
        onSubscribe={vi.fn()}
        onUnsubscribe={vi.fn()}
      />
    );

    expect(
      screen.getByRole('rowheader', {
        name: 'Ma 14.9.2026 klo 18:30, ei voi ilmoittautua',
      })
    ).toBeInTheDocument();
  });

  it('renders past mobile accordion with "Tapahtuma päättynyt", "Ilmoittautunut" badge, and no action button', async () => {
    vi.setSystemTime(new Date('2026-09-15T10:00:00Z'));
    useMediaQueryLessThanMock.mockReturnValue(true);

    try {
      render(
        <EventOccurrencesTable
          event={baseEvent}
          occurrences={[baseOccurrences[0]]}
          childId="child-1"
          enrolledOccurrenceId="occ-1"
          onEnrol={vi.fn()}
          onSubscribe={vi.fn()}
          onUnsubscribe={vi.fn()}
        />
      );

      expect(screen.getByText('Tapahtuma päättynyt')).toBeInTheDocument();
      expect(screen.getByText('Ilmoittautunut')).toBeInTheDocument();
      expect(
        screen.queryByRole('button', { name: /Ilmoittaudu|Katso tiedot/i })
      ).not.toBeInTheDocument();
    } finally {
      useMediaQueryLessThanMock.mockReturnValue(false);
    }
  });
});
