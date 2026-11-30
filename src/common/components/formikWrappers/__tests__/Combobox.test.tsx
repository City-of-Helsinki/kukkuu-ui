import { describe, expect, it, vi } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Formik } from 'formik';

import { customRender as render } from '../../../test/customRender';
import Combobox from '../Combobox';

describe('Combobox', () => {
  const options = [
    { label: 'Suomi', value: 'fi' },
    { label: 'Ruotsi', value: 'sv' },
  ];

  it('stops Escape key propagation when catchEscapeKey is true and menu is open', async () => {
    const user = userEvent.setup();
    const parentKeyDown = vi.fn();

    render(
      // eslint-disable-next-line jsx-a11y/no-static-element-interactions -- simulates ancestor modal keydown listener
      <div onKeyDown={parentKeyDown}>
        <Formik initialValues={{ languages: [] }} onSubmit={vi.fn()}>
          <Combobox
            id="test-combobox"
            name="languages"
            label="Kielet"
            options={options}
            catchEscapeKey
          />
        </Formik>
      </div>
    );

    const toggleButton = screen.getByRole('combobox', { name: /Kielet/i });

    // When closed, Escape should bubble to parent
    toggleButton.focus();
    await user.keyboard('{Escape}');
    expect(parentKeyDown).toHaveBeenCalledTimes(1);

    // Open the dropdown menu
    await user.click(toggleButton);
    expect(toggleButton).toHaveAttribute('aria-expanded', 'true');

    // HDS Select throttles consecutive open/close toggle commands (200ms)
    await new Promise((resolve) => setTimeout(resolve, 250));

    // When open, Escape should close the dropdown and NOT bubble to parent (e.g. ReactModal)
    parentKeyDown.mockClear();
    await user.keyboard('{Escape}');
    expect(toggleButton).toHaveAttribute('aria-expanded', 'false');
    expect(parentKeyDown).not.toHaveBeenCalled();
  });
});
