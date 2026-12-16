import { FunctionComponent } from 'react';
import { Formik, FormikProps, Form } from 'formik';
import { useTranslation } from 'react-i18next';
import classnames from 'classnames';
import { ButtonPresetTheme } from 'hds-react';
import * as yup from 'yup';

import styles from './childForm.module.scss';
import FormikDropdown from '../../../common/components/formikWrappers/FormikDropdown';
import { Child } from '../types/ChildInputTypes';
import { getTranslatedRelationshipOptions } from '../ChildUtils';
import Button from '../../../common/components/button/Button';
import FormikTextInput from '../../../common/components/formikWrappers/FormikTextInput';
import { SUPPORTED_START_BIRTH_YEAR } from '../../../common/time/TimeConstants';
import { CHILD_FORM_TEST_ID } from './constants';
import { ChildFormType } from '../enums';
import { useThemePathOptions } from '../../event/search/hooks/useThemePathOptions';

const schema = yup.object().shape({
  homeCity: yup.string().required('validation.general.required'),
  postalCode: yup
    .string()
    .length(5, 'registration.form.child.postalCode.input.error.length')
    .required('validation.general.required'),
  name: yup
    .string()
    .required('validation.general.required')
    .max(255, 'validation.maxLength'),
  birthyear: yup
    .number()
    .required('validation.general.required')
    .min(SUPPORTED_START_BIRTH_YEAR, 'validation.date.unSupported')
    .max(new Date().getFullYear(), 'validation.date.unSupported'),
  relationship: yup.object().shape({
    type: yup.string().required('validation.general.required'),
  }),
});

interface ChildFormProps {
  initialValues: Child;
  onSubmit: (payload: Child) => void | Promise<void>;
  onDelete?: () => void;
  onCancel: () => void;
  setFormIsFilling: (value: boolean) => void;
  formType?: ChildFormType;
}

const immutableFields = new Set(['birthyear']);

const ChildForm: FunctionComponent<ChildFormProps> = ({
  initialValues,
  onSubmit,
  onDelete,
  onCancel,
  setFormIsFilling,
  formType = ChildFormType.ADD,
}) => {
  const { t } = useTranslation();
  const isEditForm = formType === ChildFormType.EDIT;

  const onFormSubmit = (values: Child) => {
    setFormIsFilling(false);
    return onSubmit(values);
  };

  const isFieldImmutable = (fieldName: string) => {
    return isEditForm && immutableFields.has(fieldName);
  };

  const relationshipOptions = getTranslatedRelationshipOptions(t);
  const { options: themePathOptions } = useThemePathOptions('id');
  const isImmutable = isFieldImmutable('birthyear');

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={schema}
      onSubmit={onFormSubmit}
    >
      {({ isSubmitting, values }: FormikProps<Child>) => (
        <Form id="childForm" data-testid={CHILD_FORM_TEST_ID} noValidate>
          <FormikTextInput
            className={styles.formField}
            type="number"
            name="birthyear"
            id="birthyear"
            readOnly={isImmutable}
            disabled={isSubmitting}
            label={t('homePage.preliminaryForm.childBirthyear.input.label')}
            required={true}
            placeholder={
              isImmutable
                ? undefined
                : t(
                    'homePage.preliminaryForm.childBirthyear.input.year.placeholder'
                  )
            }
          />
          <FormikTextInput
            className={styles.formField}
            id="name"
            name="name"
            required={true}
            disabled={isSubmitting}
            label={t('registration.form.child.name.input.label')}
            autoComplete="off"
            placeholder={t('registration.form.child.name.input.placeholder')}
          />
          {!isEditForm && (
            <FormikTextInput
              id="homeCity"
              name="homeCity"
              label={t('homePage.preliminaryForm.childHomeCity.input.label')}
              required={true}
              disabled={isSubmitting}
              placeholder={t(
                'homePage.preliminaryForm.childHomeCity.input.placeholder'
              )}
            />
          )}
          <FormikTextInput
            className={styles.formField}
            id="postalCode"
            name="postalCode"
            required={true}
            disabled={isSubmitting}
            autoComplete="postal-code"
            label={t('registration.form.child.postalCode.input.label')}
            placeholder={t(
              'registration.form.child.postalCode.input.placeholder'
            )}
          />
          <FormikDropdown
            className={styles.formField}
            id="themePathId"
            name="themePathId"
            value={values.themePathId || ''}
            label={t('search.filter.themePathLabel')}
            required={false}
            clearable={true}
            disabled={isSubmitting}
            options={themePathOptions}
            placeholder={t('search.filter.themePathPlaceholder')}
          />
          <FormikDropdown
            className={styles.formField}
            id="relationship.type"
            name="relationship.type"
            value={values.relationship?.type || ''}
            label={t('registration.form.child.relationship.input.label')}
            required={true}
            disabled={isSubmitting}
            options={relationshipOptions}
            placeholder={t('common.select.default.text')}
          />
          <div
            className={classnames(styles.buttonGroup, styles.editChildButtons)}
          >
            <Button
              type="submit"
              theme={ButtonPresetTheme.Black}
              className={styles.submitButton}
              disabled={isSubmitting}
            >
              {t(
                isEditForm
                  ? 'common.modal.save.text'
                  : 'child.form.modal.add.label'
              )}
            </Button>
            <Button
              variant="secondary"
              theme={ButtonPresetTheme.Black}
              className={styles.cancelButton}
              onClick={onCancel}
            >
              {t('common.modal.cancel.text')}
            </Button>
          </div>
          {isEditForm && (
            <Button
              variant="supplementary"
              theme={ButtonPresetTheme.Black}
              className={styles.deleteChildButton}
              onClick={onDelete}
              aria-haspopup="dialog"
              aria-label={t('profile.child.detail.delete.ariaLabel')}
            >
              <span className={styles.deleteChildButtonText}>
                {t('profile.child.detail.delete.text')}
              </span>
            </Button>
          )}
        </Form>
      )}
    </Formik>
  );
};

export default ChildForm;
