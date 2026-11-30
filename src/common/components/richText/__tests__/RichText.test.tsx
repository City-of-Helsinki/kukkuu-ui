import { describe, expect, it } from 'vitest';
import { screen } from '@testing-library/react';

import { customRender as render } from '../../../test/customRender';
import AppConfig from '../../../../domain/app/AppConfig';
import RichText from '../RichText';

describe('RichText', () => {
  it('renders external HTML links with target="_blank", rel="noopener noreferrer", external icon, and accessible label', () => {
    render(
      <RichText text='<p>Lisätietoja <a href="https://example.com/info">täältä</a>.</p>' />
    );

    const link = screen.getByRole('link', { name: /täältä/ });
    expect(link).toHaveAttribute('href', 'https://example.com/info');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    expect(link).toHaveAttribute(
      'aria-label',
      expect.stringContaining('täältä.')
    );
    expect(link.querySelector('svg[aria-hidden="true"]')).toBeInTheDocument();
  });

  it('renders internal HTML links without target="_blank" or external icon', () => {
    const internalUrl = `${AppConfig.origin}/events/event-1`;
    render(
      <RichText text={`<p>Katso <a href="${internalUrl}">tapahtuma</a>.</p>`} />
    );

    const link = screen.getByRole('link', { name: 'tapahtuma' });
    expect(link).toHaveAttribute('href', '/events/event-1');
    expect(link).not.toHaveAttribute('target', '_blank');
    expect(link).not.toHaveAttribute('aria-label');
    expect(link.querySelector('svg')).toBeNull();
  });

  it('sanitizes unsafe HTML tags such as script', () => {
    render(
      <RichText text='<p>Turvallinen teksti</p><script>alert("xss")</script>' />
    );

    expect(screen.getByText('Turvallinen teksti')).toBeInTheDocument();
    expect(document.querySelector('script')).toBeNull();
  });

  it('preserves newline-delimited paragraphs for plain text', () => {
    render(<RichText text={'Ensimmäinen kappale\nToinen kappale'} />);

    expect(screen.getByText('Ensimmäinen kappale').tagName).toBe('P');
    expect(screen.getByText('Toinen kappale').tagName).toBe('P');
  });

  it('converts bare external URLs in plain text into links and excludes trailing punctuation', () => {
    render(
      <RichText text="Katso lisätiedot osoitteesta https://example.com/event." />
    );

    const link = screen.getByRole('link', {
      name: /https:\/\/example\.com\/event/,
    });
    expect(link).toHaveAttribute('href', 'https://example.com/event');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    expect(link.querySelector('svg[aria-hidden="true"]')).toBeInTheDocument();
    expect(screen.getByText(/Katso lisätiedot osoitteesta/)).toHaveTextContent(
      'Katso lisätiedot osoitteesta https://example.com/event.'
    );
  });

  it('routes internal URLs via React Router without target="_blank"', () => {
    const internalUrl = `${AppConfig.origin}/events/event-1`;
    render(<RichText text={`Katso tapahtuma ${internalUrl}`} />);

    const link = screen.getByRole('link', { name: internalUrl });
    expect(link).toHaveAttribute('href', '/events/event-1');
    expect(link).not.toHaveAttribute('target', '_blank');
  });

  it('preserves balanced closing parentheses in plain-text URLs while excluding trailing period', () => {
    render(
      <RichText text="Lisätiedot: https://en.wikipedia.org/wiki/Helsinki_(disambiguation)." />
    );

    const link = screen.getByRole('link', {
      name: /https:\/\/en\.wikipedia\.org\/wiki\/Helsinki_\(disambiguation\)/,
    });
    expect(link).toHaveAttribute(
      'href',
      'https://en.wikipedia.org/wiki/Helsinki_(disambiguation)'
    );
    expect(screen.getByText(/Lisätiedot:/)).toHaveTextContent(
      'Lisätiedot: https://en.wikipedia.org/wiki/Helsinki_(disambiguation).'
    );
  });

  it('treats angle-enclosed URLs without HTML tags as plain text and linkifies them', () => {
    render(<RichText text="Katso <https://example.com/event>" />);

    const link = screen.getByRole('link', {
      name: /https:\/\/example\.com\/event/,
    });
    expect(link).toHaveAttribute('href', 'https://example.com/event');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    expect(link.querySelector('svg[aria-hidden="true"]')).toBeInTheDocument();
  });
});
