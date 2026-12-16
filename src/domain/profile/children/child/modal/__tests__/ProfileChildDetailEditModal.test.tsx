// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-nocheck
import { vi } from 'vitest';
import { act, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { customRender as render } from '../../../../../../common/test/customRender';
import ProfileChildDetailEditModal from '../ProfileChildDetailEditModal';
import * as ProfileContextModule from '../../../../hooks/useProfileContext';
import { childData } from '../../../../../child/__mocks__/childMocks';

const mockRefetchProfile = vi.fn();

const defaultProps = {
  setIsOpen: vi.fn(),
  editChild: vi.fn(),
  deleteChild: vi.fn(),
  childBeingEdited: childData,
};

describe('ProfileChildDetailEditModal', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.spyOn(ProfileContextModule, 'useProfileContext').mockReturnValue({
      profile: { id: 'profile-1' },
      refetchProfile: mockRefetchProfile,
      clearProfile: vi.fn(),
      updateProfile: vi.fn(),
      isLoading: false,
      isFetchCalled: true,
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  const renderModal = (props = {}) =>
    render(<ProfileChildDetailEditModal {...defaultProps} {...props} />, []);

  const getCancelButton = () =>
    screen.getByRole('button', { name: 'Peruuta' });

  const getDeleteButton = () =>
    screen.getByRole('button', { name: /Poista lapsen tiedot/i });

  it('renders the edit form modal with the correct label', () => {
    renderModal();

    expect(screen.getByText('Muokkaa lapsen tietoja')).toBeInTheDocument();
  });

  it('calls setIsOpen(false) when cancel is clicked', async () => {
    const setIsOpen = vi.fn();
    const user = userEvent.setup();
    renderModal({ setIsOpen });

    await user.click(getCancelButton());

    expect(setIsOpen).toHaveBeenCalledWith(false);
  });

  it('keeps the edit modal open until the update completes', async () => {
    let resolveEdit: () => void = () => {};
    const editPromise = new Promise<void>((resolve) => {
      resolveEdit = resolve;
    });
    const editChild = vi.fn(() => editPromise);
    const setIsOpen = vi.fn();
    const user = userEvent.setup();
    renderModal({
      editChild,
      setIsOpen,
      childBeingEdited: {
        ...childData,
        relationships: {
          edges: [{ node: { type: 'PARENT' } }],
        },
      },
    });

    await user.click(screen.getByRole('button', { name: 'Tallenna' }));

    expect(editChild).toHaveBeenCalledTimes(1);
    expect(setIsOpen).not.toHaveBeenCalled();
    expect(screen.getByLabelText(/lapsen nimi/i)).toBeDisabled();
    expect(getCancelButton()).toBeEnabled();
    expect(getDeleteButton()).toBeEnabled();

    resolveEdit();
    await waitFor(() => expect(setIsOpen).toHaveBeenCalledWith(false));
  });

  it('does not close the editor after a pending update is cancelled', async () => {
    let resolveEdit: () => void = () => {};
    const editPromise = new Promise<void>((resolve) => {
      resolveEdit = resolve;
    });
    const setIsOpen = vi.fn();
    const user = userEvent.setup();
    renderModal({
      editChild: vi.fn(() => editPromise),
      setIsOpen,
      childBeingEdited: {
        ...childData,
        relationships: {
          edges: [{ node: { type: 'PARENT' } }],
        },
      },
    });

    await user.click(screen.getByRole('button', { name: 'Tallenna' }));
    await user.click(getCancelButton());
    await act(async () => {
      resolveEdit();
      await editPromise;
    });

    expect(setIsOpen).toHaveBeenCalledTimes(1);
    expect(setIsOpen).toHaveBeenCalledWith(false);
  });

  it('does not close delete confirmation after a pending update completes', async () => {
    let resolveEdit: () => void = () => {};
    const editPromise = new Promise<void>((resolve) => {
      resolveEdit = resolve;
    });
    const setIsOpen = vi.fn();
    const user = userEvent.setup();
    renderModal({
      editChild: vi.fn(() => editPromise),
      setIsOpen,
      childBeingEdited: {
        ...childData,
        relationships: {
          edges: [{ node: { type: 'PARENT' } }],
        },
      },
    });

    await user.click(screen.getByRole('button', { name: 'Tallenna' }));
    await user.click(getDeleteButton());
    await act(async () => {
      resolveEdit();
      await editPromise;
    });

    expect(
      screen.getByText('Haluatko varmasti poistaa lapsen tiedot?')
    ).toBeInTheDocument();
    expect(setIsOpen).not.toHaveBeenCalled();
  });

  it('does not close the editor after a pending update resolves following Escape', async () => {
    let resolveEdit: () => void = () => {};
    const editPromise = new Promise<void>((resolve) => {
      resolveEdit = resolve;
    });
    const setIsOpen = vi.fn();
    const user = userEvent.setup();
    renderModal({
      editChild: vi.fn(() => editPromise),
      setIsOpen,
      childBeingEdited: {
        ...childData,
        relationships: {
          edges: [{ node: { type: 'PARENT' } }],
        },
      },
    });

    await user.click(screen.getByRole('button', { name: 'Tallenna' }));
    await user.keyboard('{Escape}');
    await act(async () => {
      resolveEdit();
      await editPromise;
    });

    expect(setIsOpen).toHaveBeenCalledTimes(1);
    expect(setIsOpen).toHaveBeenCalledWith(false);
  });

  it('does not close the editor after a pending update resolves following unmount', async () => {
    let resolveEdit: () => void = () => {};
    const editPromise = new Promise<void>((resolve) => {
      resolveEdit = resolve;
    });
    const setIsOpen = vi.fn();
    const user = userEvent.setup();
    const { unmount } = renderModal({
      editChild: vi.fn(() => editPromise),
      setIsOpen,
      childBeingEdited: {
        ...childData,
        relationships: {
          edges: [{ node: { type: 'PARENT' } }],
        },
      },
    });

    await user.click(screen.getByRole('button', { name: 'Tallenna' }));
    unmount();
    await act(async () => {
      resolveEdit();
      await editPromise;
    });

    expect(setIsOpen).not.toHaveBeenCalled();
  });

  it('shows the delete confirmation modal when "Poista lapsen tiedot" is clicked', async () => {
    const user = userEvent.setup();
    renderModal();

    await user.click(getDeleteButton());

    expect(
      screen.getByText('Haluatko varmasti poistaa lapsen tiedot?')
    ).toBeInTheDocument();
  });

  it('calls deleteChild and setIsOpen(false) when deletion is confirmed', async () => {
    const setIsOpen = vi.fn();
    const deleteChild = vi.fn();
    const user = userEvent.setup();
    renderModal({ setIsOpen, deleteChild });

    await user.click(getDeleteButton());
    // Click the confirm button in the delete confirmation modal
    await user.click(getDeleteButton());

    expect(deleteChild).toHaveBeenCalledTimes(1);
    expect(setIsOpen).toHaveBeenCalledWith(false);
  });

  it('calls setIsOpen(false) when delete confirmation is cancelled', async () => {
    const setIsOpen = vi.fn();
    const user = userEvent.setup();
    renderModal({ setIsOpen });

    await user.click(getDeleteButton());
    await user.click(getCancelButton());

    expect(setIsOpen).toHaveBeenCalledWith(false);
  });

  it('calls refetchProfile when delete flow is opened', async () => {
    const user = userEvent.setup();
    renderModal();

    await user.click(getDeleteButton());

    expect(mockRefetchProfile).toHaveBeenCalledTimes(1);
  });
});
