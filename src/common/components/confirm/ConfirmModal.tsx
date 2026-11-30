import { FunctionComponent, useId } from 'react';
import { ButtonPresetTheme } from 'hds-react';

import Modal from '../modal/Modal';
import styles from './confirmModal.module.scss';
import Button from '../button/Button';

interface ConfirmModalProps {
  isOpen: boolean;
  setIsOpen: (value: boolean) => void;
  answer: (answer: boolean) => void;
  heading: string;
  cancel: string;
  ok: string;
  children?: React.ReactNode;
}

const ConfirmModal: FunctionComponent<ConfirmModalProps> = ({
  isOpen,
  setIsOpen,
  answer,
  heading,
  cancel,
  ok,
  children,
}) => {
  const descriptionId = useId();

  const onOk = () => {
    setIsOpen(false);
    answer(true);
  };

  const onCancel = () => {
    setIsOpen(false);
    answer(false);
  };

  return (
    <Modal
      isOpen={isOpen}
      label={heading}
      ariaDescribedBy={children ? descriptionId : undefined}
      showLabelIcon={false}
      showMandatoryFieldLegend={false}
      toggleModal={(value: boolean) => {
        setIsOpen(value);
        if (!value) {
          answer(false);
        }
      }}
      className={styles.modal}
    >
      {children && <div id={descriptionId}>{children}</div>}
      <div className={styles.buttonGroup}>
        <Button
          className={styles.cancelButton}
          variant="secondary"
          theme={ButtonPresetTheme.Black}
          onClick={onCancel}
        >
          {cancel}
        </Button>
        <Button
          theme={ButtonPresetTheme.Black}
          className={styles.okButton}
          onClick={onOk}
        >
          {ok}
        </Button>
      </div>
    </Modal>
  );
};

export default ConfirmModal;
