import type { GraphQLHandlerMap, GraphQLVariables } from '../graphql/mockGraphQL';
import { browserTestUser } from '../../jwt';
import { EXISTING_PROJECT_YEAR } from '../../constants';

export type MockChildOverrides = {
  id?: string;
  name?: string;
  birthyear?: number;
  postalCode?: string;
  projectName?: string;
  themePathName?: string | null;
};

export type MockProfileOverrides = {
  id?: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  phoneNumber?: string;
  language?: 'FI' | 'SV' | 'EN';
  hasAcceptedCommunication?: boolean;
  children?: MockChildOverrides[];
};

const DEFAULT_CHILD_ID = 'Q2hpbGROb2RlOm1vY2stY2hpbGQtMQ==';
const DEFAULT_GUARDIAN_ID = 'R3VhcmRpYW5Ob2RlOm1vY2stZ3VhcmRpYW4tMQ==';
const DEFAULT_PROJECT_ID = 'UHJvamVjdE5vZGU6bW9jay1wcm9qZWN0LTIwMjA=';

export function createMockChild(overrides: MockChildOverrides = {}) {
  const id = overrides.id ?? DEFAULT_CHILD_ID;
  const birthyear = overrides.birthyear ?? EXISTING_PROJECT_YEAR;
  const themePath =
    overrides.themePathName === null
      ? null
      : {
          id: 'VGhlbWVQYXRoOm1vY2stMQ==',
          slug: 'musiikki',
          name: overrides.themePathName ?? 'Musiikki',
          __typename: 'ThemePathNode',
        };

  return {
    id,
    name: overrides.name ?? 'Hertta Mocklapsi',
    birthyear,
    postalCode: overrides.postalCode ?? '00100',
    themePath,
    project: {
      id: DEFAULT_PROJECT_ID,
      name: overrides.projectName ?? 'Helsingin kaupunginorkesteri',
      year: birthyear,
      __typename: 'ProjectNode',
    },
    relationships: {
      edges: [
        {
          node: {
            id: 'UmVsYXRpb25zaGlwTm9kZTptb2NrLTE=',
            type: 'PARENT',
            __typename: 'RelationshipNode',
          },
          __typename: 'RelationshipNodeEdge',
        },
      ],
      __typename: 'RelationshipNodeConnection',
    },
    upcomingEventsAndEventGroups: {
      edges: [],
      __typename: 'EventOrEventGroupConnection',
    },
    occurrences: {
      edges: [],
      __typename: 'OccurrenceNodeConnection',
    },
    enrolments: {
      edges: [],
      __typename: 'EnrolmentNodeConnection',
    },
    __typename: 'ChildNode',
  };
}

export function createMockProfile(overrides: MockProfileOverrides = {}) {
  const childOverridesList = overrides.children ?? [{}];
  const children = childOverridesList.map((childOverrides, index) =>
    createMockChild({
      id: childOverrides.id ?? `Q2hpbGROb2RlOm1vY2stY2hpbGQt${index + 1}`,
      ...childOverrides,
    })
  );

  return {
    id: overrides.id ?? DEFAULT_GUARDIAN_ID,
    firstName: overrides.firstName ?? browserTestUser.given_name,
    lastName: overrides.lastName ?? browserTestUser.family_name,
    email: overrides.email ?? browserTestUser.email,
    phoneNumber: overrides.phoneNumber ?? '0401234567',
    language: overrides.language ?? 'FI',
    hasAcceptedCommunication: overrides.hasAcceptedCommunication ?? true,
    children: {
      edges: children.map((child) => ({
        node: child,
        __typename: 'ChildNodeEdge',
      })),
      __typename: 'ChildNodeConnection',
    },
    languagesSpokenAtHome: {
      edges: [
        {
          node: {
            id: 'TGFuZ3VhZ2VOb2RlOmZp',
            __typename: 'LanguageNode',
          },
          __typename: 'LanguageNodeEdge',
        },
      ],
      __typename: 'LanguageNodeConnection',
    },
    __typename: 'GuardianNode',
  };
}

export function createMockChildById(overrides: MockChildOverrides = {}) {
  const baseChild = createMockChild(overrides);

  return {
    id: baseChild.id,
    name: baseChild.name,
    birthyear: baseChild.birthyear,
    postalCode: baseChild.postalCode,
    themePath: baseChild.themePath,
    project: baseChild.project,
    activeInternalAndTicketSystemEnrolments: {
      edges: [],
      __typename: 'InternalOrTicketSystemEnrolmentConnection',
    },
    upcomingEventsAndEventGroups: {
      edges: [],
      __typename: 'EventOrEventGroupConnection',
    },
    pastEvents: {
      edges: [],
      __typename: 'EventConnection',
    },
    relationships: baseChild.relationships,
    __typename: 'ChildNode',
  };
}

/**
 * Create Kukkuu GraphQL API mock handlers for the Profile page (`profileQuery`
 * and `childByIdQuery`).
 */
export function createProfileApiMocks(
  overrides: MockProfileOverrides = {}
): GraphQLHandlerMap {
  const profile = createMockProfile(overrides);
  const childByIdMap = new Map(
    profile.children.edges.map(({ node }) => [
      node.id,
      createMockChildById({
        id: node.id,
        name: node.name,
        birthyear: node.birthyear,
        postalCode: node.postalCode,
        projectName: node.project.name,
        themePathName: node.themePath?.name ?? null,
      }),
    ])
  );

  return {
    profileQuery: {
      data: {
        myProfile: profile,
      },
    },
    childByIdQuery: (variables: GraphQLVariables) => {
      const requestedId = String(variables.id ?? '');
      const child =
        childByIdMap.get(requestedId) ??
        childByIdMap.values().next().value ??
        createMockChildById({ id: requestedId });

      return {
        data: {
          child,
        },
      };
    },
  };
}
