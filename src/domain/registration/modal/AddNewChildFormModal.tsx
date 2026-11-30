import { useState } from 'react';
import * as React from 'react';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';

import { useDialogFocusRestore } from '../../../common/accessibility/useDialogFocusRestore';
import { primaryChildFormDataSelector } from '../state/RegistrationSelectors';
import { Child } from '../../child/types/ChildInputTypes';
import ChildFormModal from '../../child/modal/ChildFormModal';
import { getChildFormModalValues } from '../../child/ChildUtils';
import { isChildEligible } from '../notEligible/NotEligibleUtils';
import ChildAlertNonEligibleModal from '../../child/modal/alert/nonEligible/ChildAlertNonEligibleModal';

const AddNewChildFormModal: React.FunctionComponent<{
  setIsOpen: (value: boolean) => void;
  addChild: (payload: Child) => void;
}> = ({ setIsOpen, addChild }) => {
  const primaryChildData = useSelector(primaryChildFormDataSelector);
  const { t } = useTranslation();
  const initialFormData = getChildFormModalValues(primaryChildData);

  const [isFormOpen, setIsFormOpen] = useState(true);
  const [isNonEligibleAlertOpen, toggleNonEligiblePrompt] = useState(false);
  useDialogFocusRestore(true, undefined, true);

  const onFormModalToggle = (isOpen: boolean) => {
    if (isOpen === false) {
      setIsFormOpen(false);
      setIsOpen(false);
    }
  };

  const onNonEligibleAlertToggle = (isOpen: boolean) => {
    if (isOpen === false) {
      setIsOpen(false);
    }
  };

  const onSubmit = (payload: Child) => {
    const isEligible = isChildEligible(payload);
    if (!isEligible) {
      toggleNonEligiblePrompt(true);
      setIsFormOpen(false);
      return;
    }

    addChild(payload);
    setIsOpen(false);
  };

  const onCancel = () => {
    setIsOpen(false);
  };

  if (isFormOpen) {
    return (
      <ChildFormModal
        initialValues={initialFormData}
        onSubmit={onSubmit}
        onCancel={onCancel}
        label={t('child.form.modal.add.label')}
        isOpen={isFormOpen}
        setIsOpen={onFormModalToggle}
      />
    );
  }

  if (isNonEligibleAlertOpen) {
    return <ChildAlertNonEligibleModal setIsOpen={onNonEligibleAlertToggle} />;
  }

  return null;
};

export default AddNewChildFormModal;
