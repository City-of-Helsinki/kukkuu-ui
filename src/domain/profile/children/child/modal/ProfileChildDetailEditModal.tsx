import { FunctionComponent, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { useDialogFocusRestore } from '../../../../../common/accessibility/useDialogFocusRestore';
import { Child } from '../../../../child/types/ChildInputTypes';
import ChildFormModal from '../../../../child/modal/ChildFormModal';
import { ChildFormType } from '../../../../child/enums';
import {
  getChildFormModalValues,
  getSupportedChildData,
} from '../../../../child/ChildUtils';
import { normalizeProfileChild } from '../../../ProfileUtil';
import type { ChildDetailEditModalPayload } from '../types';
import ChildConfirmDeleteModal from '../../../../child/modal/confirm/delete/ChildConfirmDeleteModal';
import { isChildEligible } from '../../../../registration/notEligible/NotEligibleUtils';
import ChildAlertNonEligibleModal from '../../../../child/modal/alert/nonEligible/ChildAlertNonEligibleModal';
import { ChildByIdResponse } from '../../../../child/types/ChildByIdQueryTypes';
import { useProfileContext } from '../../../hooks/useProfileContext';

const ProfileChildDetailEditModal: FunctionComponent<{
  setIsOpen: (value: boolean) => void;
  editChild: (payload: ChildDetailEditModalPayload) => void | Promise<void>;
  deleteChild: () => void;
  childBeingEdited: ChildByIdResponse;
}> = ({ setIsOpen, editChild, deleteChild, childBeingEdited }) => {
  const { t } = useTranslation();
  const normalizedChild = normalizeProfileChild(childBeingEdited);
  const initialFormData = getChildFormModalValues(normalizedChild);
  const { refetchProfile } = useProfileContext();
  const [isFormOpen, setIsFormOpen] = useState(true);
  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);
  const [isNonEligibleAlertOpen, toggleNonEligiblePrompt] = useState(false);
  // Token of the save that may still close the editor; null when none may.
  const pendingSubmissionRef = useRef<symbol | null>(null);
  const invalidatePendingSubmission = () => {
    pendingSubmissionRef.current = null;
  };
  useDialogFocusRestore(true, undefined, true);

  useEffect(() => invalidatePendingSubmission, []);

  const onFormModalToggle = (isOpen: boolean) => {
    if (isOpen === false) {
      invalidatePendingSubmission();
      setIsFormOpen(false);
      setIsOpen(false);
    }
  };

  const openDeleteConfirmModal = () => {
    invalidatePendingSubmission();
    setIsFormOpen(false);
    setIsDeleteConfirmOpen(true);
    void refetchProfile();
  };

  // Both the delete-confirm and non-eligible-alert modals only need to close
  // the whole edit flow when they are dismissed.
  const closeOnDismiss = (isOpen: boolean) => {
    if (isOpen === false) {
      setIsOpen(false);
    }
  };

  const onSubmit = async (payload: Child) => {
    const isEligible = isChildEligible(payload, true);
    if (!isEligible) {
      toggleNonEligiblePrompt(true);
      setIsFormOpen(false);
      return;
    }

    // Ensure that we're using the correct typing when we're updating and querying
    // children. updateChild_updateChild_child has a different set of fields compared to
    // childByIdQuery_child
    const supportedChildPayload: ChildDetailEditModalPayload =
      getSupportedChildData(payload, true);
    const submission = Symbol('submission');
    pendingSubmissionRef.current = submission;
    await editChild(supportedChildPayload);
    if (pendingSubmissionRef.current === submission) {
      setIsOpen(false);
    }
  };

  const onCancel = () => {
    invalidatePendingSubmission();
    setIsOpen(false);
  };

  const onDelete = () => {
    deleteChild();
    setIsOpen(false);
  };

  if (isFormOpen) {
    return (
      <ChildFormModal
        initialValues={initialFormData}
        onSubmit={onSubmit}
        onCancel={onCancel}
        onDelete={openDeleteConfirmModal}
        label={t('child.form.modal.edit.label')}
        isOpen={isFormOpen}
        setIsOpen={onFormModalToggle}
        formType={ChildFormType.EDIT}
      />
    );
  }

  if (isDeleteConfirmOpen) {
    return (
      <ChildConfirmDeleteModal
        deleteChild={onDelete}
        setIsOpen={closeOnDismiss}
      />
    );
  }

  if (isNonEligibleAlertOpen) {
    return <ChildAlertNonEligibleModal setIsOpen={closeOnDismiss} />;
  }

  return null;
};

export default ProfileChildDetailEditModal;
