import { vi } from 'vitest';

import { Language } from '../../../../api/generatedTypes/graphql';
import type { ProfileContextType } from '../../../../profile/ProfileContext';
import type {
  MyProfile,
  MyProfileChild,
} from '../../../../profile/types/ProfileQueryTypes';
import type { EventSearchUrlContextType } from '../../context/EventSearchUrlContext';
import { DEFAULT_SEARCH_FILTERS } from '../../eventSearchUtils';

/**
 * Creates a fully typed mock child node matching `MyProfileChild`.
 */
export const createMockProfileChild = (
  overrides: Partial<MyProfileChild> = {}
): MyProfileChild => ({
  __typename: 'ChildNode',
  id: 'child-1',
  name: 'Malla Mallikas',
  birthyear: 2020,
  postalCode: '00100',
  themePath: null,
  project: {
    __typename: 'ProjectNode',
    id: 'project-1',
    name: 'Project 2020',
    year: 2020,
  },
  relationships: {
    __typename: 'RelationshipNodeConnection',
    edges: [],
  },
  upcomingEventsAndEventGroups: null,
  occurrences: {
    __typename: 'OccurrenceNodeConnection',
    edges: [],
  },
  enrolments: {
    __typename: 'EnrolmentNodeConnection',
    edges: [],
  },
  ...overrides,
});

/**
 * Creates a fully typed mock guardian profile matching `MyProfile`.
 */
export const createMockProfile = (
  overrides: Partial<MyProfile> = {}
): MyProfile => ({
  __typename: 'GuardianNode',
  id: 'profile-1',
  firstName: 'Huoltaja',
  lastName: 'Mallikas',
  email: 'huoltaja@example.com',
  phoneNumber: '+358401234567',
  language: Language.Fi,
  hasAcceptedCommunication: true,
  children: {
    __typename: 'ChildNodeConnection',
    edges: [],
  },
  languagesSpokenAtHome: {
    __typename: 'LanguageNodeConnection',
    edges: [],
  },
  ...overrides,
});

/**
 * Creates a fully typed `ProfileContextType` value for hook tests.
 */
export const createProfileContextValue = (
  overrides: Partial<ProfileContextType> = {}
): ProfileContextType => ({
  profile: null,
  clearProfile: vi.fn(),
  updateProfile: vi.fn(),
  refetchProfile: vi.fn().mockResolvedValue(undefined),
  isLoading: false,
  isFetchCalled: false,
  ...overrides,
});

/**
 * Creates a fully typed `EventSearchUrlContextType` value for hook tests.
 */
export const createUrlContextValue = (
  overrides: Partial<EventSearchUrlContextType> = {}
): EventSearchUrlContextType => ({
  activeChildId: undefined,
  committedFilters: DEFAULT_SEARCH_FILTERS,
  hasChildren: false,
  commitSearchToUrl: vi.fn(),
  ...overrides,
});
