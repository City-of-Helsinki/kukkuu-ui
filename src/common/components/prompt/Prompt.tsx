import React from 'react';
import { Dialog, Button, IconQuestionCircle, ButtonVariant } from 'hds-react';
import { useTranslation } from 'react-i18next';

export type PromptProps = {
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
};

export const Prompt = ({ message, onConfirm, onCancel }: PromptProps) => {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = React.useState(false);
  const dialogId = React.useId();
  const titleId = React.useId();
  const descriptionId = React.useId();
  const close = () => setIsOpen(false);
  const handleCancel = () => {
    onCancel();
    close();
  };
  return (
    <Dialog
      id={dialogId}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      isOpen={isOpen}
      close={handleCancel}
      closeButtonLabelText={t('common.closeButton.altText')}
    >
      <Dialog.Header
        id={titleId}
        title={t('common.form.leave.warning.title')}
        iconStart={<IconQuestionCircle aria-hidden="true" />}
      />
      <Dialog.Content>
        <p id={descriptionId} className="text-body">
          {message}
        </p>
      </Dialog.Content>
      <Dialog.ActionButtons>
        <Button
          onClick={() => {
            onConfirm();
            close();
          }}
        >
          {t('common.form.leave.warning.confirm')}
        </Button>
        <Button onClick={handleCancel} variant={ButtonVariant.Secondary}>
          {t('common.modal.cancel.text')}
        </Button>
      </Dialog.ActionButtons>
    </Dialog>
  );
};
