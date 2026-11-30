import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ReactModal from 'react-modal';
import { describe, expect, it, vi } from 'vitest';

import ConfirmModal from '../ConfirmModal';

ReactModal.setAppElement(
  document.body.appendChild(document.createElement('div'))
);

describe('ConfirmModal', () => {
  it('calls answer(false) and setIsOpen(false) when dismissed via close button', async () => {
    const user = userEvent.setup();
    const setIsOpen = vi.fn();
    const answer = vi.fn();

    render(
      <ConfirmModal
        isOpen={true}
        setIsOpen={setIsOpen}
        answer={answer}
        heading="Vahvista toiminto"
        cancel="Peruuta"
        ok="Vahvista"
      >
        <p>Vahvistuksen kuvaus</p>
      </ConfirmModal>
    );

    const dialog = screen.getByRole('dialog', { name: 'Vahvista toiminto' });
    expect(dialog).toHaveAccessibleDescription('Vahvistuksen kuvaus');

    await user.click(screen.getByRole('button', { name: 'Sulje' }));

    expect(setIsOpen).toHaveBeenCalledWith(false);
    expect(answer).toHaveBeenCalledWith(false);
  });
});
