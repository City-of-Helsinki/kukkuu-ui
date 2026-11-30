import { gql } from '@apollo/client';

export const childByIdQuery = gql`
  fragment EnrolmentEventGroupFields on EventGroupNode {
    id
    name
    publishedAt
    invitationMessage(format: HTML)
  }

  fragment EnrolmentEventFields on EventNode {
    id
    name
    shortDescription
    duration
    image
    imageAltText
    participantsPerInvite
    themePaths {
      id
      slug
      name
    }
    ticketSystem {
      type
    }
    eventGroup {
      ...EnrolmentEventGroupFields
    }
  }

  fragment PastEventOccurrenceFields on OccurrenceNode {
    id
    time
  }

  fragment PastEventOccurrencesFields on OccurrenceNodeConnection {
    edges {
      node {
        ...PastEventOccurrenceFields
      }
    }
  }

  fragment PastEventFields on EventNode {
    id
    name
    shortDescription
    image
    imageAltText
    participantsPerInvite
    occurrences {
      ...PastEventOccurrencesFields
    }
  }

  fragment PastEventsFields on EventConnection {
    edges {
      node {
        ...PastEventFields
      }
    }
  }

  fragment EnrolmentVenueFields on VenueNode {
    id
    name
    address
  }

  fragment EnrolmentOccurrenceFields on OccurrenceNode {
    id
    time
    languages {
      alpha3Code
      name
    }
    accessibilities {
      id
      slug
      name
      sortOrder
    }
    venue {
      ...EnrolmentVenueFields
    }
    event {
      ...EnrolmentEventFields
    }
  }

  fragment ActiveInternalEnrolmentFields on EnrolmentNode {
    id
    referenceId
    occurrence {
      ...EnrolmentOccurrenceFields
    }
    __typename
  }

  fragment ActiveTicketmasterEnrolmentFields on TicketmasterEnrolmentNode {
    id
    event {
      ...EnrolmentEventFields
    }
    __typename
  }

  fragment ActiveLippupisteEnrolmentFields on LippupisteEnrolmentNode {
    id
    event {
      ...EnrolmentEventFields
    }
    __typename
  }

  fragment ActiveTixlyEnrolmentFields on TixlyEnrolmentNode {
    id
    event {
      ...EnrolmentEventFields
    }
    __typename
  }

  fragment ActiveInternalAndTicketSystemEnrolmentsFields on InternalOrTicketSystemEnrolmentConnection {
    edges {
      node {
        ... on EnrolmentNode {
          ...ActiveInternalEnrolmentFields
        }
        ... on TicketmasterEnrolmentNode {
          ...ActiveTicketmasterEnrolmentFields
        }
        ... on LippupisteEnrolmentNode {
          ...ActiveLippupisteEnrolmentFields
        }
        ... on TixlyEnrolmentNode {
          ...ActiveTixlyEnrolmentFields
        }
      }
    }
  }

  fragment UpcomingEventFields on EventNode {
    id
    name
    shortDescription
    image
    imageAltText
    participantsPerInvite
    enrolmentDeniedReason(childId: $id)
    registrationOpensAt
    __typename
  }

  fragment UpcomingEventGroupEventFields on EventNode {
    id
    name
    publishedAt
    enrolmentDeniedReason(childId: $id)
    registrationOpensAt
    __typename
  }

  fragment UpcomingEventGroupFields on EventGroupNode {
    id
    name
    shortDescription
    image
    imageAltText
    publishedAt
    invitationMessage(format: HTML)
    enrolmentDeniedReason(childId: $id)
    events(upcoming: true) {
      edges {
        node {
          ...UpcomingEventGroupEventFields
        }
      }
    }
    __typename
  }

  fragment UpcomingEventsAndEventGroupsFields on EventOrEventGroupConnection {
    edges {
      node {
        ... on EventNode {
          ...UpcomingEventFields
        }
        ... on EventGroupNode {
          ...UpcomingEventGroupFields
        }
      }
    }
  }

  fragment RelationshipFields on RelationshipNode {
    id
    type
  }

  fragment RelationshipsFields on RelationshipNodeConnection {
    edges {
      node {
        ...RelationshipFields
      }
    }
  }

  fragment ChildByIdQueryProjectFields on ProjectNode {
    id
    name
    year
  }

  fragment ChildByIdQueryFields on ChildNode {
    id
    name
    birthyear
    postalCode
    themePath {
      id
      slug
      name
    }
    project {
      ...ChildByIdQueryProjectFields
    }
    activeInternalAndTicketSystemEnrolments {
      ...ActiveInternalAndTicketSystemEnrolmentsFields
    }
    upcomingEventsAndEventGroups {
      ...UpcomingEventsAndEventGroupsFields
    }
    pastEvents {
      ...PastEventsFields
    }
    relationships {
      ...RelationshipsFields
    }
  }

  query childByIdQuery($id: ID!) {
    child(id: $id) {
      ...ChildByIdQueryFields
    }
  }
`;

export const childNotesByIdQuery = gql`
  fragment ChildNotesByIdQueryFields on ChildNotesNode {
    childId
    notes
  }

  query childNotesByIdQuery($id: ID!) {
    childNotes(id: $id) {
      ...ChildNotesByIdQueryFields
    }
  }
`;
