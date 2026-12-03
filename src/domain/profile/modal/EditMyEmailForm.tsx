import * as React from 'react';
import { Formik, FormikProps, FormikErrors, Form, FormikHelpers } from 'formik';
import { useTranslation, Trans } from 'react-i18next';
import { useMutation } from '@apollo/client';
import { toast } from 'react-toastify';
import * as Sentry from '@sentry/browser';
import * as yup from 'yup';
import { ButtonPresetTheme } from 'hds-react';

import styles from './editProfileModal.module.scss';
import {
  UpdateMyEmailMutationDocument,
  type UpdateMyEmailMutation,
  UpdateMyEmailMutationInput,
} from '../../api/generatedTypes/graphql';
import Button from '../../../common/components/button/Button';
import FormikTextInput from '../../../common/components/formikWrappers/FormikTextInput';
import Link from '../../../common/components/link/Link';
import RequestVerificationTokenButton from './RequestVerificationTokenButton';
import { EditProfileModalProps } from './EditProfileModal';
import graphqlClient from '../../api/client';
import AppConfig from '../../app/AppConfig';

const emailChangeSchema = yup.object().shape({
  email: yup
    .string()
    .email('registration.form.guardian.email.input.error')
    .required('validation.general.required'),
  verificationToken: yup
    .string()
    .required('validation.general.required')
    .max(20, 'validation.maxLength'),
});

export default function EditMyEmailForm({
  initialValues: { email: originalEmail },
}: Pick<EditProfileModalProps, 'initialValues'>) {
  const { t } = useTranslation();
  const emailChangeInfoId = React.useId();
  const newTabHintId = React.useId();

  const [isChangingEmail, setIsChangingEmail] = React.useState(false);
  const [updateMyEmail] = useMutation<UpdateMyEmailMutation>(
    UpdateMyEmailMutationDocument,
    {
      client: graphqlClient,
    }
  );

  const onSubmit = async (
    { email, verificationToken }: UpdateMyEmailMutationInput,
    { setFieldValue, setFieldError }: FormikHelpers<UpdateMyEmailMutationInput>
  ) => {
    try {
      await updateMyEmail({
        variables: {
          input: {
            email,
            verificationToken,
          },
        },
      });
      setIsChangingEmail(false);
      setFieldValue('verificationToken', '');
      toast.success(t('registration.submitMutation.successfulMessage'));
    } catch (error) {
      if (
        error instanceof Error &&
        error.message.includes('token is invalid')
      ) {
        setFieldError(
          'verificationToken',
          t('registration.form.guardian.email.verificationToken.errors.invalid')
        );
        toast.error(t('registration.form.guardian.email.errors.unsuccessful'));
      } else {
        toast.error(t('registration.submitMutation.errorMessage'));
        Sentry.captureException(error);
      }
    }
  };

  const validate = ({ email }: UpdateMyEmailMutationInput) => {
    const errors: FormikErrors<UpdateMyEmailMutationInput> = {};

    if (email === originalEmail) {
      return {
        ...errors,
        email: 'registration.form.guardian.email.input.notChanged',
      };
    }
    return errors;
  };

  const changeEmailButtonRef = React.useRef<HTMLButtonElement>(null);
  const wasChangingEmailRef = React.useRef(false);

  // Focus email field when opening email change; restore focus to change button when closing
  React.useEffect(() => {
    if (isChangingEmail) {
      (document.querySelector(`#email`) as HTMLInputElement)?.focus();
    } else if (wasChangingEmailRef.current) {
      changeEmailButtonRef.current?.focus();
    }
    wasChangingEmailRef.current = isChangingEmail;
  }, [isChangingEmail]);

  return (
    <Formik
      initialValues={{
        email: originalEmail,
        verificationToken: '',
      }}
      onSubmit={onSubmit}
      validate={validate}
      validationSchema={emailChangeSchema}
    >
      {({
        isSubmitting,
        values,
        errors,
        touched,
      }: FormikProps<UpdateMyEmailMutationInput>) => {
        const hasEmailChanged = values.email !== originalEmail;
        const shouldLockActions = isSubmitting || !hasEmailChanged;
        // HDS TextInput lets a consumer-supplied aria-describedby replace its own,
        // so the error element id (`${id}-error`, see HDS InputWrapper) is listed
        // here too to keep the error announced.
        const hasEmailError = Boolean(touched.email && errors.email);
        const emailDescribedBy = [
          emailChangeInfoId,
          hasEmailError ? 'email-error' : undefined,
        ]
          .filter(Boolean)
          .join(' ');
        return (
          <Form noValidate>
            <FormikTextInput
              className={styles.formField}
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              readOnly={!isChangingEmail}
              label={t('registration.form.guardian.email.input.label')}
              aria-describedby={emailDescribedBy}
            />
            <p id={emailChangeInfoId} className={styles.emailChangeInfo}>
              <Trans
                i18nKey="registration.form.guardian.email.change.info"
                components={{
                  profileLink: (
                    <Link
                      href={AppConfig.helsinkiProfileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-describedby={newTabHintId}
                    />
                  ),
                }}
              />
            </p>
            {/* Hidden, so it is exposed only as the link's description */}
            <span id={newTabHintId} hidden>
              {t('common.openInNewTabAriaLabel')}
            </span>
            {!isChangingEmail && (
              <Button
                ref={changeEmailButtonRef}
                className={styles.emailChangeButton}
                variant="supplementary"
                onClick={() => {
                  setIsChangingEmail(true);
                }}
              >
                {t('registration.form.guardian.email.change.button')}
              </Button>
            )}

            {isChangingEmail && (
              <>
                <RequestVerificationTokenButton
                  email={values.email}
                  disabled={shouldLockActions}
                />
                <FormikTextInput
                  className={styles.formField}
                  id="verificationToken"
                  name="verificationToken"
                  label={t(
                    'registration.form.guardian.email.verificationToken.input.label'
                  )}
                  placeholder={t(
                    'registration.form.guardian.email.verificationToken.input.placeholder'
                  )}
                  helperText={t(
                    'registration.form.guardian.email.verificationToken.input.helper'
                  )}
                  autoComplete="off"
                  disabled={shouldLockActions}
                />

                <div className={styles.buttonsWrapper}>
                  <Button
                    type="submit"
                    theme={ButtonPresetTheme.Black}
                    className={styles.submitButton}
                    disabled={shouldLockActions}
                  >
                    {t('common.modal.save.textWithSubject', {
                      subject: t(
                        'registration.form.guardian.email.input.label'
                      ),
                    })}
                  </Button>

                  <Button
                    onClick={() => setIsChangingEmail(false)}
                    variant="secondary"
                    theme={ButtonPresetTheme.Black}
                    type="button"
                    className={styles.cancelButton}
                  >
                    {t('common.modal.cancel.text')}
                  </Button>
                </div>
              </>
            )}
          </Form>
        );
      }}
    </Formik>
  );
}
