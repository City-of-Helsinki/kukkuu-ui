import { describe, expect, it } from 'vitest';
import { screen } from '@testing-library/react';

import { customRender as render } from '../../../../common/test/customRender';
import EventContent from '../EventContent';
import { EventParticipantsPerInvite } from '../../../api/generatedTypes/graphql';

describe('EventContent', () => {
  const baseEvent = {
    id: 'event-1',
    name: 'Teatteriesitys',
    description: 'Hieno esitys lapsille ja vanhemmille.',
    duration: 60,
    participantsPerInvite: EventParticipantsPerInvite.ChildAndGuardian,
  };

  it('renders event description and sidebar', () => {
    render(
      <EventContent
        event={baseEvent}
      />
    );

    expect(screen.getByText('Kuvaus')).toBeInTheDocument();
    expect(
      screen.getByText('Hieno esitys lapsille ja vanhemmille.')
    ).toBeInTheDocument();
  });

  it('renders children passed into the main column', () => {
    render(
      <EventContent event={baseEvent}>
        <div data-testid="custom-child">Child Content</div>
      </EventContent>
    );

    expect(screen.getByTestId('custom-child')).toBeInTheDocument();
  });

  it('renders HTML links in event description as clickable link elements', () => {
    render(
      <EventContent
        event={{
          ...baseEvent,
          description:
            '<p>Lisätietoja <a href="https://example.com/info">tapahtumasivulta</a>.</p>',
        }}
      />
    );

    expect(
      screen.getByRole('link', { name: /tapahtumasivulta/ })
    ).toHaveAttribute('href', 'https://example.com/info');
  });

  it('renders bare URLs in plain-text event description as clickable link elements', () => {
    render(
      <EventContent
        event={{
          ...baseEvent,
          description: 'Lisätietoja osoitteesta https://example.com/details.',
        }}
      />
    );

    const link = screen.getByRole('link', {
      name: /https:\/\/example\.com\/details/,
    });
    expect(link).toHaveAttribute('href', 'https://example.com/details');
    expect(link).toHaveAttribute('target', '_blank');
  });
});
