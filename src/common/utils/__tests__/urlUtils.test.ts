import { describe, expect, it } from 'vitest';

import { normalizeExternalUrl, stripTrailingPunctuation } from '../urlUtils';

describe('stripTrailingPunctuation', () => {
  it('removes trailing sentence punctuation from URLs', () => {
    expect(stripTrailingPunctuation('https://example.com/event.')).toBe(
      'https://example.com/event'
    );
    expect(stripTrailingPunctuation('https://example.com/event!?')).toBe(
      'https://example.com/event'
    );
  });

  it('preserves balanced closing parentheses belonging to the URL', () => {
    expect(
      stripTrailingPunctuation(
        'https://en.wikipedia.org/wiki/Helsinki_(disambiguation)'
      )
    ).toBe('https://en.wikipedia.org/wiki/Helsinki_(disambiguation)');

    expect(
      stripTrailingPunctuation(
        'https://en.wikipedia.org/wiki/Helsinki_(disambiguation).'
      )
    ).toBe('https://en.wikipedia.org/wiki/Helsinki_(disambiguation)');
  });

  it('strips unbalanced closing parentheses surrounding a URL', () => {
    expect(stripTrailingPunctuation('https://example.com/path).')).toBe(
      'https://example.com/path'
    );
    expect(
      stripTrailingPunctuation(
        'https://en.wikipedia.org/wiki/Helsinki_(disambiguation)).'
      )
    ).toBe('https://en.wikipedia.org/wiki/Helsinki_(disambiguation)');
  });
});

describe('normalizeExternalUrl', () => {
  it('preserves http and https URLs including mixed case and trims whitespace', () => {
    expect(normalizeExternalUrl('https://ticketmaster.fi/event/123')).toBe(
      'https://ticketmaster.fi/event/123'
    );
    expect(normalizeExternalUrl('http://example.com/tickets')).toBe(
      'http://example.com/tickets'
    );
    expect(normalizeExternalUrl('  HTTPS://Example.com/Event  ')).toBe(
      'HTTPS://Example.com/Event'
    );
  });

  it('prepends https:// to protocol-less URLs', () => {
    expect(normalizeExternalUrl('www.google.com')).toBe(
      'https://www.google.com'
    );
    expect(normalizeExternalUrl('ticketmaster.fi/event/123')).toBe(
      'https://ticketmaster.fi/event/123'
    );
  });

  it('prepends https: to protocol-relative URLs', () => {
    expect(normalizeExternalUrl('//www.google.com/path')).toBe(
      'https://www.google.com/path'
    );
  });

  it('returns undefined for empty, null, or undefined inputs', () => {
    expect(normalizeExternalUrl(undefined)).toBeUndefined();
    expect(normalizeExternalUrl(null)).toBeUndefined();
    expect(normalizeExternalUrl('')).toBeUndefined();
    expect(normalizeExternalUrl('   ')).toBeUndefined();
  });

  it('returns undefined for disallowed or non-HTTP(S) schemes', () => {
    expect(normalizeExternalUrl('javascript:alert(1)')).toBeUndefined();
    expect(normalizeExternalUrl('ftp://example.com')).toBeUndefined();
    expect(normalizeExternalUrl('mailto:a@b.fi')).toBeUndefined();
    expect(normalizeExternalUrl('data:text/html,<script>1</script>')).toBeUndefined();
  });
});
