import { describe, expect, it } from 'vitest';

import { stripTrailingPunctuation } from '../urlUtils';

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
