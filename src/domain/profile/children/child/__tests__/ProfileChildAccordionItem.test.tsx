import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import * as Sentry from '@sentry/browser';

import { customRender as render } from '../../../../../common/test/customRender';
import { fakeThemePath } from '../../../../../utils/eventMockDataUtils';
import ProfileChildAccordionItem from '../ProfileChildAccordionItem';
import { childByIdQuery } from '../../../../child/queries/ChildQueries';
import * as ProfileContextModule from '../../../hooks/useProfileContext';
import {
  EnrolmentDeniedReason,
  EventParticipantsPerInvite,
} from '../../../../api/generatedTypes/graphql';

vi.mock('@sentry/browser', () => ({
  captureException: vi.fn(),
}));

vi.mock('@apollo/client', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@apollo/client')>();
  return {
    ...actual,
    useQuery: vi.fn(actual.useQuery),
  };
});

vi.mock('../modal/ProfileChildDetailEditModal', () => ({
  default: ({ setIsOpen }: { setIsOpen: (v: boolean) => void }) => (
    <div data-testid="child-edit-modal">
      <button onClick={() => setIsOpen(false)}>Close child modal</button>
    </div>
  ),
}));

vi.mock('../ProfileEnrolledEventCard', () => ({
  default: ({ enrolment }: { enrolment: { id: string } }) => (
    <div data-testid={`enrolled-card-${enrolment.id}`}>Enrolled Event</div>
  ),
}));

const mockChild = {
  __typename: 'ChildNode' as const,
  id: 'child-1',
  name: 'Elias',
  birthyear: 2024,
  postalCode: '00100',
  themePath: fakeThemePath({ slug: 'story', name: 'Tarina' }),
  project: {
    __typename: 'ProjectNode' as const,
    id: 'project-1',
    name: 'Test Project',
    year: 2024,
  },
  relationships: {
    __typename: 'RelationshipNodeConnection' as const,
    edges: [],
  },
  upcomingEventsAndEventGroups: {
    __typename: 'EventOrEventGroupConnection' as const,
    edges: [],
  },
  occurrences: {
    __typename: 'OccurrenceNodeConnection' as const,
    edges: [],
  },
  enrolments: {
    __typename: 'EnrolmentNodeConnection' as const,
    edges: [],
  },
};

const mockChildByIdData = {
  __typename: 'ChildNode' as const,
  id: 'child-1',
  name: 'Elias',
  birthyear: 2024,
  postalCode: '00100',
  themePath: fakeThemePath({ slug: 'story', name: 'Tarina' }),
  project: {
    __typename: 'ProjectNode' as const,
    id: 'project-1',
    name: 'Test Project',
    year: 2024,
  },
  relationships: {
    __typename: 'RelationshipNodeConnection' as const,
    edges: [],
  },
  activeInternalAndTicketSystemEnrolments: {
    __typename: 'InternalOrTicketSystemEnrolmentConnection' as const,
    edges: [
      {
        __typename: 'InternalOrTicketSystemEnrolmentEdge' as const,
        node: {
          __typename: 'EnrolmentNode' as const,
          id: 'enrol-1',
          referenceId: 'ref-1',
          occurrence: {
            __typename: 'OccurrenceNode' as const,
            id: 'occ-1',
            time: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(),
            venue: {
              __typename: 'VenueNode' as const,
              id: 'v-1',
              name: 'Annantalo',
              address: 'Annankatu 30',
            },
            event: {
              __typename: 'EventNode' as const,
              id: 'ev-1',
              name: 'Taidepaja',
              shortDescription: 'Kuvaus',
              duration: 60,
              image: null,
              imageAltText: null,
              participantsPerInvite: EventParticipantsPerInvite.Family,
              eventGroup: {
                __typename: 'EventGroupNode' as const,
                id: 'eg-1',
                name: 'Syksy 2026',
                publishedAt: '2026-08-01T10:00:00.000Z',
                invitationMessage:
                  'Kutsu kulttuurin kummilapselle!\nHei Kulttuurin kummilapsi!\nTervetuloa syksyn 2026 tapahtumiin.',
              },
            },
          },
        },
      },
    ],
  },
  upcomingEventsAndEventGroups: {
    __typename: 'EventOrEventGroupConnection' as const,
    edges: [],
  },
  pastEvents: {
    __typename: 'EventConnection' as const,
    edges: [
      {
        __typename: 'EventEdge' as const,
        node: {
          __typename: 'EventNode' as const,
          id: 'past-ev-1',
          name: 'Menneen taidepaja',
          shortDescription: 'Menneen kuvaus',
          duration: 60,
          image: null,
          imageAltText: null,
          participantsPerInvite: EventParticipantsPerInvite.Family,
          occurrences: {
            __typename: 'OccurrenceNodeConnection' as const,
            edges: [
              {
                __typename: 'OccurrenceNodeEdge' as const,
                node: {
                  __typename: 'OccurrenceNode' as const,
                  id: 'past-occ-1',
                  time: '2025-05-10T10:00:00.000Z',
                },
              },
            ],
          },
        },
      },
    ],
  },
};

const childByIdMock = {
  request: {
    query: childByIdQuery,
    variables: { id: 'child-1' },
  },
  result: {
    data: { child: mockChildByIdData },
  },
};

describe('ProfileChildAccordionItem', () => {
  beforeEach(() => {
    vi.spyOn(ProfileContextModule, 'useProfileContext').mockReturnValue({
      profile: null,
      refetchProfile: vi.fn(),
      clearProfile: vi.fn(),
      updateProfile: vi.fn(),
      isLoading: false,
      isFetchCalled: true,
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders child identity info, enrolled event card, and past events links when child has active future enrolment', async () => {
    render(
      <ProfileChildAccordionItem child={mockChild} initiallyOpen={true} />,
      [childByIdMock]
    );

    // Accordion heading (child name should not be duplicated as a nested heading)
    expect(screen.getAllByRole('heading', { name: 'Elias' })).toHaveLength(1);
    expect(
      screen.getByRole('heading', { level: 3, name: 'Elias' })
    ).toBeInTheDocument();

    // Left column identity
    await waitFor(() => {
      expect(screen.getByText('Teemapolku: Tarina')).toBeInTheDocument();
    });

    // Future events heading should not create a nested region landmark
    expect(
      screen.getByRole('heading', { level: 4, name: 'Tulevat tapahtumat' })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('region', { name: 'Tulevat tapahtumat' })
    ).not.toBeInTheDocument();

    const editBtn = screen.getByRole('button', {
      name: /muokkaa lapsen elias tietoja/i,
    });
    expect(editBtn).toBeInTheDocument();
    expect(editBtn).toHaveAttribute('aria-haspopup', 'dialog');

    // Event group heading and enrolled event card are displayed
    await waitFor(() => {
      expect(
        screen.getByRole('heading', { level: 5, name: 'Syksy 2026' })
      ).toBeInTheDocument();
      expect(screen.getByTestId('enrolled-card-enrol-1')).toBeInTheDocument();
    });

    // Search prompt and not started note are NOT shown when child is already enrolled
    expect(
      screen.queryByRole('link', { name: /etsi tapahtumia/i })
    ).not.toBeInTheDocument();
    expect(
      screen.queryByText('Ilmoittautuminen tapahtumiin alkaa myöhemmin.')
    ).not.toBeInTheDocument();

    // Expand past events accordion
    const user = userEvent.setup();
    const pastAccordionBtn = screen.getByRole('button', {
      name: 'Menneet tapahtumat',
    });
    await user.click(pastAccordionBtn);

    // Past events link
    expect(
      screen.getByRole('link', { name: /Menneen taidepaja/i })
    ).toHaveAttribute(
      'href',
      '/profile/child/child-1/event/past-ev-1/past'
    );
  });

  it('renders event group heading, "Ilmoittautuminen kauden tapahtumiin on alkanut!" and search button when child has a published event group with events', async () => {
    const activeEnrolingMock = {
      request: {
        query: childByIdQuery,
        variables: { id: 'child-1' },
      },
      result: {
        data: {
          child: {
            ...mockChildByIdData,
            activeInternalAndTicketSystemEnrolments: {
              __typename: 'InternalOrTicketSystemEnrolmentConnection' as const,
              edges: [],
            },
            upcomingEventsAndEventGroups: {
              __typename: 'EventOrEventGroupConnection' as const,
              edges: [
                {
                  __typename: 'EventOrEventGroupEdge' as const,
                  node: {
                    __typename: 'EventGroupNode' as const,
                    id: 'eg-spring-1',
                    name: 'Kevät 2026',
                    shortDescription: 'Kevään tapahtumat',
                    image: '',
                    imageAltText: null,
                    publishedAt: '2026-01-15T10:00:00.000Z',
                    enrolmentDeniedReason: null,
                    events: {
                      __typename: 'EventNodeConnection' as const,
                      edges: [
                        {
                          __typename: 'EventNodeEdge' as const,
                          node: {
                            __typename: 'EventNode' as const,
                            id: 'upcoming-ev-1',
                            name: 'Kevään teatteri',
                            publishedAt: '2026-01-15T10:00:00.000Z',
                            enrolmentDeniedReason: null,
                            registrationOpensAt: null,
                          },
                        },
                      ],
                    },
                  },
                },
              ],
            },
          },
        },
      },
    };

    render(
      <ProfileChildAccordionItem child={mockChild} initiallyOpen={true} />,
      [activeEnrolingMock]
    );

    await waitFor(() => {
      expect(
        screen.getByRole('heading', { level: 5, name: 'Kevät 2026' })
      ).toBeInTheDocument();
      expect(
        screen.getByText('Ilmoittautuminen kauden tapahtumiin on alkanut!')
      ).toBeInTheDocument();
    });

    const searchLink = screen.getByRole('link', {
      name: 'Etsi tapahtumia: Elias',
    });
    expect(searchLink).toHaveAttribute(
      'href',
      '/events?child=child-1'
    );
    expect(
      screen.queryByText('Ilmoittautuminen tapahtumiin alkaa myöhemmin.')
    ).not.toBeInTheDocument();
    expect(
      screen.queryByTestId('enrolled-card-enrol-1')
    ).not.toBeInTheDocument();
  });

  it('renders registration opening time and hides search button when event group registration is not open yet', async () => {
    const registrationNotOpenGroupMock = {
      request: {
        query: childByIdQuery,
        variables: { id: 'child-1' },
      },
      result: {
        data: {
          child: {
            ...mockChildByIdData,
            activeInternalAndTicketSystemEnrolments: {
              __typename: 'InternalOrTicketSystemEnrolmentConnection' as const,
              edges: [],
            },
            upcomingEventsAndEventGroups: {
              __typename: 'EventOrEventGroupConnection' as const,
              edges: [
                {
                  __typename: 'EventOrEventGroupEdge' as const,
                  node: {
                    __typename: 'EventGroupNode' as const,
                    id: 'eg-spring-not-open',
                    name: 'Kevät 2026',
                    shortDescription: 'Kevään tapahtumat',
                    image: '',
                    imageAltText: null,
                    publishedAt: '2026-01-15T10:00:00.000Z',
                    enrolmentDeniedReason:
                      EnrolmentDeniedReason.RegistrationNotOpen,
                    events: {
                      __typename: 'EventNodeConnection' as const,
                      edges: [
                        {
                          __typename: 'EventNodeEdge' as const,
                          node: {
                            __typename: 'EventNode' as const,
                            id: 'upcoming-ev-1',
                            name: 'Kevään teatteri',
                            publishedAt: '2026-01-15T10:00:00.000Z',
                            enrolmentDeniedReason:
                              EnrolmentDeniedReason.RegistrationNotOpen,
                            registrationOpensAt: '2099-06-01T07:00:00Z',
                          },
                        },
                      ],
                    },
                  },
                },
              ],
            },
          },
        },
      },
    };

    render(
      <ProfileChildAccordionItem child={mockChild} initiallyOpen={true} />,
      [registrationNotOpenGroupMock]
    );

    await waitFor(() => {
      expect(
        screen.getByRole('heading', { level: 5, name: 'Kevät 2026' })
      ).toBeInTheDocument();
      expect(
        screen.getByText('Ilmoittautuminen alkaa 1.6.2099 klo 10:00')
      ).toBeInTheDocument();
    });

    expect(
      screen.queryByRole('link', { name: /etsi tapahtumia/i })
    ).not.toBeInTheDocument();
  });

  it('shows "Etsi tapahtumia" button when there are standalone published events without any event group', async () => {
    const standaloneEventsOnlyMock = {
      request: {
        query: childByIdQuery,
        variables: { id: 'child-1' },
      },
      result: {
        data: {
          child: {
            ...mockChildByIdData,
            activeInternalAndTicketSystemEnrolments: { edges: [] },
            upcomingEventsAndEventGroups: {
              __typename: 'EventOrEventGroupConnection' as const,
              edges: [
                {
                  __typename: 'EventOrEventGroupEdge' as const,
                  node: {
                    __typename: 'EventNode' as const,
                    id: 'upcoming-ev-1',
                    name: 'Syksyn tanssi',
                    shortDescription: 'Tanssityöpaja',
                    image: '',
                    imageAltText: null,
                    participantsPerInvite: EventParticipantsPerInvite.Family,
                    enrolmentDeniedReason: null,
                    registrationOpensAt: null,
                  },
                },
              ],
            },
          },
        },
      },
    };

    render(
      <ProfileChildAccordionItem child={mockChild} initiallyOpen={true} />,
      [standaloneEventsOnlyMock]
    );

    await waitFor(() => {
      expect(
        screen.getByText('Ilmoittautuminen kauden tapahtumiin on alkanut!')
      ).toBeInTheDocument();
    });

    const searchLink = screen.getByRole('link', {
      name: 'Etsi tapahtumia: Elias',
    });
    expect(searchLink).toHaveAttribute(
      'href',
      '/events?child=child-1'
    );
    expect(
      screen.queryByText('Ilmoittautuminen tapahtumiin alkaa myöhemmin.')
    ).not.toBeInTheDocument();
    expect(
      screen.queryByTestId('enrolled-card-enrol-1')
    ).not.toBeInTheDocument();
  });

  it('shows registration opening notice and hides search button when standalone events registration is not open yet', async () => {
    const standaloneNotOpenMock = {
      request: {
        query: childByIdQuery,
        variables: { id: 'child-1' },
      },
      result: {
        data: {
          child: {
            ...mockChildByIdData,
            activeInternalAndTicketSystemEnrolments: { edges: [] },
            upcomingEventsAndEventGroups: {
              __typename: 'EventOrEventGroupConnection' as const,
              edges: [
                {
                  __typename: 'EventOrEventGroupEdge' as const,
                  node: {
                    __typename: 'EventNode' as const,
                    id: 'upcoming-ev-1',
                    name: 'Syksyn tanssi',
                    shortDescription: 'Tanssityöpaja',
                    image: '',
                    imageAltText: null,
                    participantsPerInvite: EventParticipantsPerInvite.Family,
                    enrolmentDeniedReason:
                      EnrolmentDeniedReason.RegistrationNotOpen,
                    registrationOpensAt: '2099-06-01T07:00:00.000Z',
                  },
                },
              ],
            },
          },
        },
      },
    };

    render(
      <ProfileChildAccordionItem child={mockChild} initiallyOpen={true} />,
      [standaloneNotOpenMock]
    );

    await waitFor(() => {
      expect(
        screen.getByText('Ilmoittautuminen alkaa 1.6.2099 klo 10:00')
      ).toBeInTheDocument();
    });

    expect(
      screen.queryByRole('link', { name: /etsi tapahtumia/i })
    ).not.toBeInTheDocument();
    expect(
      screen.queryByText('Ilmoittautuminen tapahtumiin alkaa myöhemmin.')
    ).not.toBeInTheDocument();
  });

  it('shows yearly limit notice and hides search button when all standalone events are denied by yearly limit', async () => {
    const standaloneYearlyLimitMock = {
      request: {
        query: childByIdQuery,
        variables: { id: 'child-1' },
      },
      result: {
        data: {
          child: {
            ...mockChildByIdData,
            activeInternalAndTicketSystemEnrolments: { edges: [] },
            upcomingEventsAndEventGroups: {
              __typename: 'EventOrEventGroupConnection' as const,
              edges: [
                {
                  __typename: 'EventOrEventGroupEdge' as const,
                  node: {
                    __typename: 'EventNode' as const,
                    id: 'upcoming-ev-limit',
                    name: 'Syksyn tanssi',
                    shortDescription: 'Tanssityöpaja',
                    image: '',
                    imageAltText: null,
                    participantsPerInvite: EventParticipantsPerInvite.Family,
                    enrolmentDeniedReason:
                      EnrolmentDeniedReason.YearlyEnrolmentLimitReached,
                    registrationOpensAt: null,
                  },
                },
              ],
            },
          },
        },
      },
    };

    render(
      <ProfileChildAccordionItem child={mockChild} initiallyOpen={true} />,
      [standaloneYearlyLimitMock]
    );

    await waitFor(() => {
      expect(
        screen.getByText('Vuosittainen ilmoittautumiskiintiö on täynnä.')
      ).toBeInTheDocument();
    });

    expect(
      screen.queryByRole('link', { name: /etsi tapahtumia/i })
    ).not.toBeInTheDocument();
  });

  it('does not render event groups that are not published yet or do not have any published events', async () => {
    const unpublishedAndEmptyGroupsMock = {
      request: {
        query: childByIdQuery,
        variables: { id: 'child-1' },
      },
      result: {
        data: {
          child: {
            ...mockChildByIdData,
            activeInternalAndTicketSystemEnrolments: { edges: [] },
            upcomingEventsAndEventGroups: {
              __typename: 'EventOrEventGroupConnection' as const,
              edges: [
                {
                  __typename: 'EventOrEventGroupEdge' as const,
                  node: {
                    __typename: 'EventGroupNode' as const,
                    id: 'eg-unpublished',
                    name: 'Julkaisematon kausi',
                    shortDescription: null,
                    image: '',
                    imageAltText: null,
                    publishedAt: null,
                    enrolmentDeniedReason:
                      EnrolmentDeniedReason.RegistrationNotOpen,
                    events: {
                      __typename: 'EventNodeConnection' as const,
                      edges: [
                        {
                          __typename: 'EventNodeEdge' as const,
                          node: {
                            __typename: 'EventNode' as const,
                            id: 'ev-in-unpub',
                            name: 'Tapahtuma',
                            publishedAt: '2026-08-01T10:00:00.000Z',
                            enrolmentDeniedReason:
                              EnrolmentDeniedReason.RegistrationNotOpen,
                            registrationOpensAt: null,
                          },
                        },
                      ],
                    },
                  },
                },
                {
                  __typename: 'EventOrEventGroupEdge' as const,
                  node: {
                    __typename: 'EventGroupNode' as const,
                    id: 'eg-empty',
                    name: 'Tyhjä kausi',
                    shortDescription: null,
                    image: '',
                    imageAltText: null,
                    publishedAt: '2026-08-01T10:00:00.000Z',
                    enrolmentDeniedReason: null,
                    events: {
                      __typename: 'EventNodeConnection' as const,
                      edges: [],
                    },
                  },
                },
              ],
            },
          },
        },
      },
    };

    render(
      <ProfileChildAccordionItem child={mockChild} initiallyOpen={true} />,
      [unpublishedAndEmptyGroupsMock]
    );

    await waitFor(() => {
      expect(
        screen.getByText('Ilmoittautuminen tapahtumiin alkaa myöhemmin.')
      ).toBeInTheDocument();
    });

    expect(
      screen.queryByRole('heading', { name: 'Julkaisematon kausi' })
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole('heading', { name: 'Tyhjä kausi' })
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole('link', { name: /etsi tapahtumia/i })
    ).not.toBeInTheDocument();
  });

  it('renders "Ilmoittautuminen tapahtumiin alkaa myöhemmin." note when there are no available events at all', async () => {
    const noEventsMock = {
      request: {
        query: childByIdQuery,
        variables: { id: 'child-1' },
      },
      result: {
        data: {
          child: {
            ...mockChildByIdData,
            activeInternalAndTicketSystemEnrolments: { edges: [] },
            upcomingEventsAndEventGroups: { edges: [] },
          },
        },
      },
    };

    render(
      <ProfileChildAccordionItem child={mockChild} initiallyOpen={true} />,
      [noEventsMock]
    );

    await waitFor(() => {
      expect(
        screen.getByText('Ilmoittautuminen tapahtumiin alkaa myöhemmin.')
      ).toBeInTheDocument();
    });

    expect(
      screen.queryByText('Ilmoittautuminen kauden tapahtumiin on alkanut!')
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole('link', { name: /etsi tapahtumia/i })
    ).not.toBeInTheDocument();
  });

  it('renders both enrolled event group box AND open event group search prompt box when child has multiple published event groups', async () => {
    const enrolledWithSecondGroupMock = {
      request: {
        query: childByIdQuery,
        variables: { id: 'child-1' },
      },
      result: {
        data: {
          child: {
            ...mockChildByIdData,
            upcomingEventsAndEventGroups: {
              __typename: 'EventOrEventGroupConnection' as const,
              edges: [
                {
                  __typename: 'EventOrEventGroupEdge' as const,
                  node: {
                    __typename: 'EventGroupNode' as const,
                    id: 'eg-1',
                    name: 'Syksy 2026',
                    shortDescription: null,
                    image: '',
                    imageAltText: null,
                    publishedAt: '2026-08-01T10:00:00.000Z',
                    enrolmentDeniedReason:
                      EnrolmentDeniedReason.AlreadyJoinedEvent,
                    events: {
                      __typename: 'EventNodeConnection' as const,
                      edges: [
                        {
                          __typename: 'EventNodeEdge' as const,
                          node: {
                            __typename: 'EventNode' as const,
                            id: 'ev-1',
                            name: 'Taidepaja',
                            publishedAt: '2026-08-01T10:00:00.000Z',
                            enrolmentDeniedReason:
                              EnrolmentDeniedReason.AlreadyJoinedEvent,
                            registrationOpensAt: null,
                          },
                        },
                      ],
                    },
                  },
                },
                {
                  __typename: 'EventOrEventGroupEdge' as const,
                  node: {
                    __typename: 'EventGroupNode' as const,
                    id: 'eg-2',
                    name: 'Syksy 2026',
                    shortDescription: null,
                    image: '',
                    imageAltText: null,
                    publishedAt: '2026-08-15T10:00:00.000Z',
                    enrolmentDeniedReason: null,
                    events: {
                      __typename: 'EventNodeConnection' as const,
                      edges: [
                        {
                          __typename: 'EventNodeEdge' as const,
                          node: {
                            __typename: 'EventNode' as const,
                            id: 'upcoming-ev-2',
                            name: 'Toinen työpaja',
                            publishedAt: '2026-08-15T10:00:00.000Z',
                            enrolmentDeniedReason: null,
                            registrationOpensAt: null,
                          },
                        },
                      ],
                    },
                  },
                },
              ],
            },
          },
        },
      },
    };

    render(
      <ProfileChildAccordionItem child={mockChild} initiallyOpen={true} />,
      [enrolledWithSecondGroupMock]
    );

    await waitFor(() => {
      expect(
        screen.getAllByRole('heading', { level: 5, name: 'Syksy 2026' })
      ).toHaveLength(2);
      expect(screen.getByTestId('enrolled-card-enrol-1')).toBeInTheDocument();
      expect(
        screen.getByText('Ilmoittautuminen kauden tapahtumiin on alkanut!')
      ).toBeInTheDocument();
      expect(
        screen.getByRole('link', { name: /etsi tapahtumia/i })
      ).toBeInTheDocument();
    });
  });

  it('does not treat past occurrence as future enrolment and falls back to active enrolling check', async () => {
    const pastEnrolmentOccurrenceMock = {
      request: {
        query: childByIdQuery,
        variables: { id: 'child-1' },
      },
      result: {
        data: {
          child: {
            ...mockChildByIdData,
            activeInternalAndTicketSystemEnrolments: {
              __typename: 'InternalOrTicketSystemEnrolmentConnection' as const,
              edges: [
                {
                  __typename: 'InternalOrTicketSystemEnrolmentEdge' as const,
                  node: {
                    __typename: 'EnrolmentNode' as const,
                    id: 'enrol-past',
                    referenceId: 'ref-past',
                    occurrence: {
                      __typename: 'OccurrenceNode' as const,
                      id: 'occ-past',
                      time: '2020-01-01T10:00:00.000Z', // Definitely in the past
                      venue: {
                        __typename: 'VenueNode' as const,
                        id: 'v-1',
                        name: 'Annantalo',
                        address: 'Annankatu 30',
                      },
                      event: {
                        __typename: 'EventNode' as const,
                        id: 'ev-past',
                        name: 'Vanha työpaja',
                        shortDescription: 'Kuvaus',
                        duration: 60,
                        image: null,
                        imageAltText: null,
                        participantsPerInvite: EventParticipantsPerInvite.Family,
                        eventGroup: null,
                      },
                    },
                  },
                },
              ],
            },
            upcomingEventsAndEventGroups: {
              __typename: 'EventOrEventGroupConnection' as const,
              edges: [
                {
                  __typename: 'EventOrEventGroupEdge' as const,
                  node: {
                    __typename: 'EventGroupNode' as const,
                    id: 'eg-open-1',
                    name: 'Kevät 2026',
                    shortDescription: 'Kuvaus',
                    image: '',
                    imageAltText: null,
                    publishedAt: '2026-01-10T10:00:00.000Z',
                    enrolmentDeniedReason: null,
                    events: {
                      __typename: 'EventNodeConnection' as const,
                      edges: [
                        {
                          __typename: 'EventNodeEdge' as const,
                          node: {
                            __typename: 'EventNode' as const,
                            id: 'upcoming-ev-1',
                            name: 'Kevään teatteri',
                            publishedAt: '2026-01-10T10:00:00.000Z',
                            enrolmentDeniedReason: null,
                            registrationOpensAt: null,
                          },
                        },
                      ],
                    },
                  },
                },
              ],
            },
          },
        },
      },
    };

    render(
      <ProfileChildAccordionItem child={mockChild} initiallyOpen={true} />,
      [pastEnrolmentOccurrenceMock]
    );

    // The past enrolment card should NOT be shown in the future events section
    await waitFor(() => {
      expect(
        screen.getByText('Ilmoittautuminen kauden tapahtumiin on alkanut!')
      ).toBeInTheDocument();
    });
    expect(
      screen.queryByTestId('enrolled-card-enrol-past')
    ).not.toBeInTheDocument();

    // Ended active enrolment is immediately merged into Past Events (avoiding backend leeway gap)
    const user = userEvent.setup();
    await user.click(
      screen.getByRole('button', { name: 'Menneet tapahtumat' })
    );
    expect(
      screen.getByRole('link', { name: /Vanha työpaja/i })
    ).toHaveAttribute('href', '/profile/child/child-1/event/ev-past/past');
  });

  it('keeps an ongoing occurrence visible in future events until its end time', async () => {
    const ongoingStart = new Date(Date.now() - 30 * 60 * 1000).toISOString();
    const ongoingEnrolmentMock = {
      request: {
        query: childByIdQuery,
        variables: { id: 'child-1' },
      },
      result: {
        data: {
          child: {
            ...mockChildByIdData,
            activeInternalAndTicketSystemEnrolments: {
              __typename: 'InternalOrTicketSystemEnrolmentConnection' as const,
              edges: [
                {
                  __typename: 'InternalOrTicketSystemEnrolmentEdge' as const,
                  node: {
                    __typename: 'EnrolmentNode' as const,
                    id: 'enrol-ongoing',
                    referenceId: 'ref-ongoing',
                    occurrence: {
                      __typename: 'OccurrenceNode' as const,
                      id: 'occ-ongoing',
                      time: ongoingStart,
                      venue: {
                        __typename: 'VenueNode' as const,
                        id: 'v-1',
                        name: 'Annantalo',
                        address: 'Annankatu 30',
                      },
                      event: {
                        __typename: 'EventNode' as const,
                        id: 'ev-ongoing',
                        name: 'Käynnissä oleva työpaja',
                        shortDescription: 'Kuvaus',
                        duration: 60,
                        image: null,
                        imageAltText: null,
                        participantsPerInvite: EventParticipantsPerInvite.Family,
                        eventGroup: null,
                      },
                    },
                  },
                },
              ],
            },
            upcomingEventsAndEventGroups: {
              __typename: 'EventOrEventGroupConnection' as const,
              edges: [],
            },
          },
        },
      },
    };

    render(
      <ProfileChildAccordionItem child={mockChild} initiallyOpen={true} />,
      [ongoingEnrolmentMock]
    );

    await waitFor(() => {
      expect(
        screen.getByTestId('enrolled-card-enrol-ongoing')
      ).toBeInTheDocument();
    });
  });

  it('deduplicates ended active enrolment when already returned in API pastEvents', async () => {
    const duplicatePastEnrolmentMock = {
      request: {
        query: childByIdQuery,
        variables: { id: 'child-1' },
      },
      result: {
        data: {
          child: {
            ...mockChildByIdData,
            activeInternalAndTicketSystemEnrolments: {
              __typename: 'InternalOrTicketSystemEnrolmentConnection' as const,
              edges: [
                {
                  __typename: 'InternalOrTicketSystemEnrolmentEdge' as const,
                  node: {
                    __typename: 'EnrolmentNode' as const,
                    id: 'enrol-dup-past',
                    referenceId: 'ref-dup-past',
                    occurrence: {
                      __typename: 'OccurrenceNode' as const,
                      id: 'past-occ-1',
                      time: '2025-05-10T10:00:00.000Z',
                      venue: {
                        __typename: 'VenueNode' as const,
                        id: 'v-1',
                        name: 'Annantalo',
                        address: 'Annankatu 30',
                      },
                      event: {
                        __typename: 'EventNode' as const,
                        id: 'past-ev-1',
                        name: 'Menneen taidepaja',
                        shortDescription: 'Menneen kuvaus',
                        duration: 60,
                        image: null,
                        imageAltText: null,
                        participantsPerInvite: EventParticipantsPerInvite.Family,
                        eventGroup: null,
                      },
                    },
                  },
                },
              ],
            },
          },
        },
      },
    };

    render(
      <ProfileChildAccordionItem child={mockChild} initiallyOpen={true} />,
      [duplicatePastEnrolmentMock]
    );

    await waitFor(() => {
      expect(screen.getByText('Teemapolku: Tarina')).toBeInTheDocument();
    });

    const user = userEvent.setup();
    await user.click(
      screen.getByRole('button', { name: 'Menneet tapahtumat' })
    );

    expect(
      screen.getAllByRole('link', { name: /Menneen taidepaja/i })
    ).toHaveLength(1);
  });

  it('opens child edit modal when edit button is clicked', async () => {
    const user = userEvent.setup();

    render(
      <ProfileChildAccordionItem child={mockChild} initiallyOpen={true} />,
      [childByIdMock]
    );

    await waitFor(() => {
      expect(
        screen.getByRole('button', { name: /muokkaa lapsen elias tietoja/i })
      ).toBeInTheDocument();
    });

    await user.click(
      screen.getByRole('button', { name: /muokkaa lapsen elias tietoja/i })
    );

    expect(screen.getByTestId('child-edit-modal')).toBeInTheDocument();
  });

  it('renders empty past events text when pastEvents is empty', async () => {
    const emptyPastMock = {
      request: {
        query: childByIdQuery,
        variables: { id: 'child-1' },
      },
      result: {
        data: {
          child: {
            ...mockChildByIdData,
            pastEvents: { edges: [] },
          },
        },
      },
    };

    render(
      <ProfileChildAccordionItem child={mockChild} initiallyOpen={true} />,
      [emptyPastMock]
    );

    await waitFor(() => {
      expect(screen.getByText('Teemapolku: Tarina')).toBeInTheDocument();
    });

    const user = userEvent.setup();
    const pastAccordionBtn = screen.getByRole('button', {
      name: 'Menneet tapahtumat',
    });
    await user.click(pastAccordionBtn);

    expect(screen.getByText('Ei menneitä tapahtumia')).toBeInTheDocument();
  });

  it('opens and closes the invitation letter modal with API content when "Lue kutsukirje" is clicked on an enrolled event group box', async () => {
    const user = userEvent.setup();

    render(
      <ProfileChildAccordionItem child={mockChild} initiallyOpen={true} />,
      [childByIdMock]
    );

    const readLetterBtn = await screen.findByRole('button', {
      name: /lue kutsukirje: syksy 2026/i,
    });
    expect(readLetterBtn).toBeEnabled();
    expect(readLetterBtn).toHaveAttribute('aria-haspopup', 'dialog');

    await user.click(readLetterBtn);

    expect(
      await screen.findByRole('heading', {
        name: 'Kutsukirje: Syksy 2026',
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 3,
        name: 'Kutsu kulttuurin kummilapselle!',
      })
    ).toBeInTheDocument();
    expect(
      screen.getByText('Hei Kulttuurin kummilapsi!')
    ).toBeInTheDocument();
    expect(
      screen.getByText('Tervetuloa syksyn 2026 tapahtumiin.')
    ).toBeInTheDocument();

    const closeButtons = screen.getAllByRole('button', { name: 'Sulje' });
    await user.click(closeButtons[closeButtons.length - 1]);

    await waitFor(() => {
      expect(
        screen.queryByRole('heading', { name: 'Kutsukirje: Syksy 2026' })
      ).not.toBeInTheDocument();
    });
    expect(readLetterBtn).toHaveFocus();
  });

  it('disables "Lue kutsukirje" button and shows missing tooltip when invitationMessage is null', async () => {
    const missingInvitationMock = {
      request: {
        query: childByIdQuery,
        variables: { id: 'child-1' },
      },
      result: {
        data: {
          child: {
            ...mockChildByIdData,
            activeInternalAndTicketSystemEnrolments: {
              __typename: 'InternalOrTicketSystemEnrolmentConnection' as const,
              edges: [],
            },
            upcomingEventsAndEventGroups: {
              __typename: 'EventOrEventGroupConnection' as const,
              edges: [
                {
                  __typename: 'EventOrEventGroupEdge' as const,
                  node: {
                    __typename: 'EventGroupNode' as const,
                    id: 'eg-spring-open',
                    name: 'Kevät 2026',
                    shortDescription: 'Kevään tapahtumat',
                    image: '',
                    imageAltText: null,
                    publishedAt: '2026-01-15T10:00:00.000Z',
                    invitationMessage: null,
                    enrolmentDeniedReason: null,
                    events: {
                      __typename: 'EventNodeConnection' as const,
                      edges: [
                        {
                          __typename: 'EventNodeEdge' as const,
                          node: {
                            __typename: 'EventNode' as const,
                            id: 'upcoming-ev-1',
                            name: 'Kevään teatteri',
                            publishedAt: '2026-01-15T10:00:00.000Z',
                            enrolmentDeniedReason: null,
                            registrationOpensAt: null,
                          },
                        },
                      ],
                    },
                  },
                },
              ],
            },
          },
        },
      },
    };

    const user = userEvent.setup();
    render(
      <ProfileChildAccordionItem child={mockChild} initiallyOpen={true} />,
      [missingInvitationMock]
    );

    const readLetterBtn = await screen.findByRole('button', {
      name: /lue kutsukirje: kevät 2026/i,
    });
    expect(readLetterBtn).toHaveAttribute('aria-disabled', 'true');
    expect(readLetterBtn).not.toBeDisabled();
    expect(readLetterBtn).toHaveAttribute('aria-describedby');

    const tooltip = screen.getByRole('tooltip', { hidden: true });
    expect(tooltip).toHaveTextContent(
      'Kutsukirjettä ei ole vielä saatavilla.'
    );
    expect(readLetterBtn.getAttribute('aria-describedby')).toBe(tooltip.id);

    const wrapper = tooltip.parentElement;
    expect(wrapper).not.toHaveAttribute('tabindex');
    expect(wrapper).not.toHaveAttribute('title');

    readLetterBtn.focus();
    expect(readLetterBtn).toHaveFocus();
    expect(readLetterBtn).toHaveAccessibleDescription(
      'Kutsukirjettä ei ole vielä saatavilla.'
    );

    // Clicking disabled button does not open the modal
    await user.click(readLetterBtn);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    // Pressing Escape dismisses the tooltip without moving focus
    await user.keyboard('{Escape}');
    expect(readLetterBtn).toHaveFocus();
    expect(tooltip).toHaveAttribute('hidden');
  });

  it('displays a dash when the child has no default theme path', async () => {
    const childWithoutThemePath = {
      ...mockChild,
      themePath: null,
    };

    render(
      <ProfileChildAccordionItem
        child={childWithoutThemePath}
        initiallyOpen={true}
      />,
      [childByIdMock]
    );

    await waitFor(() => {
      expect(screen.getByText('Teemapolku: –')).toBeInTheDocument();
    });
  });

  it('renders an error state with retry when childByIdQuery fails and recovers on retry', async () => {
    vi.mocked(Sentry.captureException).mockClear();
    const user = userEvent.setup();
    const childErrorMock = {
      request: {
        query: childByIdQuery,
        variables: { id: 'child-1' },
      },
      error: new Error('Failed to fetch child details'),
    };

    render(
      <ProfileChildAccordionItem child={mockChild} initiallyOpen={true} />,
      [childErrorMock, childByIdMock]
    );

    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent('Tapahtui virhe');
    expect(
      screen.queryByText('Ilmoittautuminen tapahtumiin alkaa myöhemmin.')
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: /muokkaa tietoja/i })
    ).not.toBeInTheDocument();
    expect(Sentry.captureException).toHaveBeenCalledTimes(1);

    await user.click(screen.getByRole('button', { name: 'Yritä uudelleen' }));

    await waitFor(() => {
      expect(screen.getByText('Teemapolku: Tarina')).toBeInTheDocument();
      expect(screen.getByTestId('enrolled-card-enrol-1')).toBeInTheDocument();
    });
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });
});
