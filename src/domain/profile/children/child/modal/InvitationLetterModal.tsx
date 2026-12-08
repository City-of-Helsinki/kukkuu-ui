import React from 'react';
import { useTranslation } from 'react-i18next';
import { ButtonPresetTheme, Dialog } from 'hds-react';
import { HtmlToReact } from '@city-of-helsinki/react-helsinki-headless-cms';

import { useDialogFocusRestore } from '../../../../../common/accessibility/useDialogFocusRestore';
import Button from '../../../../../common/components/button/Button';
import styles from './invitationLetterModal.module.scss';

export type InvitationLetterEventGroup = {
  id: string;
  name?: string | null;
  invitationMessage?: string | null;
};

export type InvitationLetterModalProps = {
  isOpen: boolean;
  onClose: () => void;
  eventGroup: InvitationLetterEventGroup | null;
};

type KeyedInvitationLine = {
  key: string;
  text: string;
};

type ParsedInvitationContent =
  | {
      heading: null;
      bodyHtml: string;
      bodyLines: null;
    }
  | {
      heading: string | null;
      bodyHtml: null;
      bodyLines: KeyedInvitationLine[];
    };

const toKeyedLines = (lines: string[]): KeyedInvitationLine[] => {
  const counts = new Map<string, number>();
  return lines.map((text) => {
    const nextCount = (counts.get(text) ?? 0) + 1;
    counts.set(text, nextCount);
    return { key: `${text}-${nextCount}`, text };
  });
};

const parseInvitationContent = (
  rawMessage: string
): ParsedInvitationContent => {
  if (/<[a-z][\s\S]*>/i.test(rawMessage)) {
    return { heading: null, bodyHtml: rawMessage, bodyLines: null };
  }

  const lines = rawMessage
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  if (lines.length <= 1) {
    return {
      heading: null,
      bodyHtml: null,
      bodyLines: toKeyedLines(lines),
    };
  }

  const [firstLine, ...restLines] = lines;
  return {
    heading: firstLine,
    bodyHtml: null,
    bodyLines: toKeyedLines(restLines),
  };
};

const InvitationLetterModal: React.FC<InvitationLetterModalProps> = ({
  isOpen,
  onClose,
  eventGroup,
}) => {
  const { t } = useTranslation();
  const openerRef = useDialogFocusRestore(isOpen);

  const trimmedMessage = eventGroup?.invitationMessage?.trim();

  if (!eventGroup || !trimmedMessage) {
    return null;
  }

  const titleId = `invitation-letter-modal-title-${eventGroup.id}`;
  const descriptionId = `invitation-letter-modal-description-${eventGroup.id}`;
  const modalTitle = eventGroup.name
    ? t('profile.events.invitationLetter.modal.title', {
        eventGroupName: eventGroup.name,
      })
    : t('profile.events.invitationLetter.modal.titleDefault');

  const { heading, bodyHtml, bodyLines } =
    parseInvitationContent(trimmedMessage);

  return (
    <Dialog
      id={`invitation-letter-dialog-${eventGroup.id}`}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      isOpen={isOpen}
      close={onClose}
      closeButtonLabelText={t('common.closeButton.altText')}
      focusAfterCloseRef={openerRef as React.RefObject<HTMLElement>}
      variant="primary"
      className={styles.modal}
    >
      <Dialog.Header id={titleId} title={modalTitle} />
      <Dialog.Content>
        <div id={descriptionId} className={styles.letterContent}>
          {heading && <h3 className={styles.letterSubject}>{heading}</h3>}
          <article>
            {bodyHtml !== null ? (
              <HtmlToReact>{bodyHtml}</HtmlToReact>
            ) : (
              bodyLines.map((line) => <p key={line.key}>{line.text}</p>)
            )}
          </article>
        </div>
      </Dialog.Content>
      <Dialog.ActionButtons>
        <Button
          variant="primary"
          theme={ButtonPresetTheme.Black}
          onClick={onClose}
        >
          {t('profile.events.invitationLetter.modal.closeButton')}
        </Button>
      </Dialog.ActionButtons>
    </Dialog>
  );
};

export default InvitationLetterModal;
