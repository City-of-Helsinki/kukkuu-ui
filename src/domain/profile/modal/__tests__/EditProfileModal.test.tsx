import React from 'react';
import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MockedResponse } from '@apollo/client/testing';

import EditProfileModal from '../EditProfileModal';
import { MyProfile } from '../../types/ProfileQueryTypes';
import { Language } from '../../../api/generatedTypes/graphql';
import { customRender as render } from '../../../../common/test/customRender';
import initModal from '../../../../common/test/initModal';
import { languagesQuery } from '../../../languages/queries/LanguageQueries';
import { HARDCODED_CMS_LANGUAGE_QUERY_RESPONSE } from '../../../languages/constants';
import AppConfig from '../../../app/AppConfig';

const TEST_HELSINKI_PROFILE_URL = 'https://helsinki-profile.example.test/';

beforeEach(() => {
  vi.spyOn(AppConfig, 'helsinkiProfileUrl', 'get').mockReturnValue(
    TEST_HELSINKI_PROFILE_URL
  );
});

const initialValues: MyProfile = {
  id: 'yuiop',
  firstName: 'asdf',
  lastName: 'fdsa',
  phoneNumber: '0904422233',
  email: 'email@example.com',
  language: Language.Sv,
  hasAcceptedCommunication: false,
  children: {
    edges: [],
  },
  languagesSpokenAtHome: {
    edges: [],
  },
};

const defaultProps = {
  initialValues,
  isOpen: true,
  setIsOpen: () => {},
};

const formData = {
  phoneNumber: '000000000',
  firstName: 'George',
  lastName: 'Lopez',
};

const languagesMock: MockedResponse = {
  request: {
    query: languagesQuery,
    variables: {},
  },
  result: { ...HARDCODED_CMS_LANGUAGE_QUERY_RESPONSE },
};

const mocks: MockedResponse[] = [languagesMock];

const getHdsSelect = (elements: HTMLElement[]) => {
  return elements[0].parentElement;
};

const selectOption = async (
  user: ReturnType<typeof userEvent.setup>,
  selectWrapper: HTMLElement | null,
  optionLabel: string
) => {
  const button = selectWrapper?.querySelector('button');
  const input = selectWrapper?.querySelector('input');
  const controller = button || input;

  if (!controller) {
    throw Error('Could not find controlling element');
  }

  await user.click(controller);

  // Wait for options to appear in document.body (HDS 4.x renders in portal)
  await waitFor(() => {
    const options = document.body.querySelectorAll('[role="option"]');
    expect(options.length).toBeGreaterThan(0);
  });

  const options = document.body.querySelectorAll('[role="option"]');
  const optionToBeSelected = Array.from(options || []).find((element) => {
    return element.textContent === optionLabel;
  });

  if (!optionToBeSelected) {
    throw Error(`Option with label "${optionLabel}" could not be found`);
  }

  await user.click(optionToBeSelected);
};

it('renders snapshot correctly', () => {
  initModal();
  const { container } = render(
    <EditProfileModal
      initialValues={initialValues}
      isOpen={true}
      setIsOpen={vi.fn()}
    />,
    mocks
  );
  expect(container).toMatchSnapshot();
});

it('should allow all fields to be filled', async () => {
  const user = userEvent.setup();
  initModal();
  render(<EditProfileModal {...defaultProps} />, mocks);

  const phoneInput = screen.getByRole('textbox', { name: 'Puhelinnumero *' });
  await user.clear(phoneInput);
  await user.type(phoneInput, formData.phoneNumber);

  const firstNameInput = screen.getByRole('textbox', { name: 'Etunimi *' });
  await user.clear(firstNameInput);
  await user.type(firstNameInput, formData.firstName);

  const lastNameInput = screen.getByRole('textbox', { name: 'Sukunimi *' });
  await user.clear(lastNameInput);
  await user.type(lastNameInput, formData.lastName);

  await selectOption(
    user,
    getHdsSelect(screen.getAllByRole('combobox', { name: /asiointikieli/i })),
    'Suomi'
  );

  // Because the component submits with a GraphQL hook we don't look
  // at the submit function, but instead just try and verify that we can
  // find all the values we set during this test.
  Object.values(formData).forEach((value) => {
    expect(screen.queryByDisplayValue(value)).not.toEqual(null);
  });
  // Handle select as a special case because it has no input
  await waitFor(() => {
    expect(
      getHdsSelect(
        screen.getAllByRole('combobox', { name: /asiointikieli/i })
      )?.querySelector('button')?.textContent
    ).toContain('Suomi');
  });
}, 10_000);

it('renders email as readOnly initially and places Save before Cancel', () => {
  initModal();
  render(<EditProfileModal {...defaultProps} />, mocks);

  const emailInput = screen.getByLabelText(/sähköpostiosoite/i);
  expect(emailInput).toHaveAttribute('readonly');

  const saveButton = screen.getByRole('button', { name: 'Tallenna' });
  const cancelButton = screen.getByRole('button', { name: 'Peruuta' });
  expect(
    saveButton.compareDocumentPosition(cancelButton) &
      Node.DOCUMENT_POSITION_FOLLOWING
  ).toBeTruthy();
});

it('explains that the email change only affects messaging and links to Helsinki profile', () => {
  initModal();
  render(<EditProfileModal {...defaultProps} />, mocks);

  const profileLink = screen.getByRole('link', { name: 'Helsinki-profiilin' });
  expect(profileLink.closest('p')).toHaveTextContent(
    'Tässä vaihdat vain sähköpostiosoitteen, johon viestit lähetetään.'
  );
  expect(profileLink).toHaveAttribute('href', TEST_HELSINKI_PROFILE_URL);
  expect(profileLink).toHaveAttribute('target', '_blank');
  expect(profileLink).toHaveAttribute('rel', 'noopener noreferrer');
  expect(profileLink).toHaveAccessibleDescription(
    'Avautuu uudessa välilehdessä'
  );
});

it('describes the email input with the info text, and with the error too when one is shown', async () => {
  const user = userEvent.setup();
  initModal();
  render(<EditProfileModal {...defaultProps} />, mocks);

  const emailInput = screen.getByRole('textbox', { name: 'Sähköpostiosoite' });
  expect(emailInput).toHaveAccessibleDescription(
    /^Tässä vaihdat vain sähköpostiosoitteen, johon viestit lähetetään\./
  );
  expect(emailInput).not.toHaveAccessibleDescription(/Et ole vielä muuttanut/);
  expect(emailInput).not.toHaveAccessibleDescription(/Avautuu uudessa/);

  await user.click(screen.getByRole('button', { name: 'Vaihda sähköposti' }));
  expect(emailInput).toHaveFocus();
  await user.click(screen.getByRole('textbox', { name: 'Etunimi *' }));

  await waitFor(() => {
    expect(emailInput).toHaveAccessibleDescription(/Et ole vielä muuttanut/);
  });
  expect(emailInput).toHaveAccessibleDescription(
    /^Tässä vaihdat vain sähköpostiosoitteen/
  );
});

it('keeps email readOnly on blur and enables editing only via change button', async () => {
  const user = userEvent.setup();
  initModal();
  render(<EditProfileModal {...defaultProps} />, mocks);

  const emailInput = screen.getByLabelText(/sähköpostiosoite/i);
  const firstNameInput = screen.getByRole('textbox', { name: 'Etunimi *' });
  const changeEmailButton = screen.getByRole('button', {
    name: 'Vaihda sähköposti',
  });

  await user.click(emailInput);
  await user.click(firstNameInput);

  expect(emailInput).toHaveAttribute('readonly');
  expect(firstNameInput).toHaveFocus();
  expect(changeEmailButton).toBeInTheDocument();

  await user.click(changeEmailButton);

  expect(emailInput).not.toHaveAttribute('readonly');
  expect(emailInput).toHaveFocus();

  // Clicking Cancel inside EditMyEmailForm restores focus to the change button
  const emailCancelButton = screen.getAllByRole('button', {
    name: 'Peruuta',
  })[0];
  await user.click(emailCancelButton);

  const restoredChangeButton = screen.getByRole('button', {
    name: 'Vaihda sähköposti',
  });
  expect(emailInput).toHaveAttribute('readonly');
  expect(restoredChangeButton).toHaveFocus();
});

it('rejects phone numbers shorter than 5 characters via Formik validation', async () => {
  const user = userEvent.setup();
  const setIsOpen = vi.fn();
  initModal();
  render(<EditProfileModal {...defaultProps} setIsOpen={setIsOpen} />, mocks);

  const phoneInput = screen.getByRole('textbox', { name: 'Puhelinnumero *' });
  await user.clear(phoneInput);
  await user.type(phoneInput, '1234');
  await user.click(screen.getByRole('button', { name: 'Tallenna' }));

  await waitFor(() => {
    expect(phoneInput).toHaveAttribute('aria-invalid', 'true');
  });
  expect(
    screen.getByText('Puhelinnumerossa on oltava vähintään 5 merkkiä')
  ).toBeInTheDocument();
  expect(setIsOpen).not.toHaveBeenCalled();
});

it('rejects phone numbers longer than 20 characters via Formik validation', async () => {
  const user = userEvent.setup();
  const setIsOpen = vi.fn();
  initModal();
  render(
    <EditProfileModal
      {...defaultProps}
      initialValues={{
        ...initialValues,
        phoneNumber: '012345678901234567890',
      }}
      setIsOpen={setIsOpen}
    />,
    mocks
  );

  const phoneInput = screen.getByRole('textbox', { name: 'Puhelinnumero *' });
  await user.click(screen.getByRole('button', { name: 'Tallenna' }));

  await waitFor(() => {
    expect(phoneInput).toHaveAttribute('aria-invalid', 'true');
  });
  expect(
    screen.getByText('Puhelinnumerossa voi olla enintään 20 merkkiä')
  ).toBeInTheDocument();
  expect(setIsOpen).not.toHaveBeenCalled();
});
