import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { customRender as render } from '../../../test/customRender';
import AnchorButton from '../AnchorButton';

describe('LinkButtonBase', () => {
  it('appends new-tab announcement to text children when openInNewTab is true', () => {
    render(
      <AnchorButton href="https://example.com" openInNewTab>
        Lue lisää
      </AnchorButton>
    );

    expect(
      screen.getByRole('link', {
        name: 'Lue lisää. Avautuu uudessa välilehdessä',
      })
    ).toBeInTheDocument();
  });

  it('handles missing, icon-only, boolean, and numeric children safely without throwing', () => {
    render(
      <>
        <AnchorButton href="https://example.com/empty" openInNewTab />
        <AnchorButton href="https://example.com/icon" openInNewTab>
          <svg aria-hidden="true" />
        </AnchorButton>
        <AnchorButton href="https://example.com/bool" openInNewTab>
          {false}
        </AnchorButton>
        <AnchorButton href="https://example.com/num" openInNewTab>
          {42}
        </AnchorButton>
      </>
    );

    const links = screen.getAllByRole('link');
    expect(links[0]).toHaveAttribute(
      'aria-label',
      'Avautuu uudessa välilehdessä'
    );
    expect(links[1]).toHaveAttribute(
      'aria-label',
      'Avautuu uudessa välilehdessä'
    );
    expect(links[2]).toHaveAttribute(
      'aria-label',
      'Avautuu uudessa välilehdessä'
    );
    expect(links[3]).toHaveAttribute(
      'aria-label',
      '42. Avautuu uudessa välilehdessä'
    );
  });
});
