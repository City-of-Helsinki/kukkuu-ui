import React, { useId, useState } from 'react';
import { useTranslation } from 'react-i18next';
import classNames from 'classnames';
import { ButtonPresetTheme, IconDocument } from 'hds-react';

import Button from '../../../../common/components/button/Button';
import styles from './invitationLetterButton.module.scss';

export type InvitationLetterButtonProps = {
  eventGroupName?: string | null;
  hasInvitationMessage: boolean;
  onClick: () => void;
};

const InvitationLetterButton: React.FC<InvitationLetterButtonProps> = ({
  eventGroupName,
  hasInvitationMessage,
  onClick,
}) => {
  const { t } = useTranslation();
  const tooltipId = useId();
  const [isTooltipDismissed, setIsTooltipDismissed] = useState(false);
  const missingTooltipText = t(
    'profile.events.invitationLetter.missingTooltip'
  );

  const button = (
    <Button
      variant="supplementary"
      theme={ButtonPresetTheme.Black}
      iconStart={<IconDocument aria-hidden="true" />}
      className={styles.invitationLetterButton}
      aria-disabled={!hasInvitationMessage || undefined}
      onClick={hasInvitationMessage ? onClick : undefined}
      onKeyDown={
        !hasInvitationMessage
          ? (event) => {
              if (event.key === 'Escape') {
                setIsTooltipDismissed(true);
              }
            }
          : undefined
      }
      aria-haspopup={hasInvitationMessage ? 'dialog' : undefined}
      aria-describedby={!hasInvitationMessage ? tooltipId : undefined}
      aria-label={
        eventGroupName
          ? t('profile.events.invitationLetter.readButtonAriaLabel', {
              eventGroupName,
            })
          : t('profile.events.invitationLetter.readButtonDefaultAriaLabel')
      }
    >
      {t('profile.events.invitationLetter.readButton')}
    </Button>
  );

  if (hasInvitationMessage) {
    return button;
  }

  return (
    <span
      className={classNames(styles.disabledTooltipWrapper, {
        [styles.tooltipDismissed]: isTooltipDismissed,
      })}
      onMouseLeave={() => setIsTooltipDismissed(false)}
      onBlur={() => setIsTooltipDismissed(false)}
    >
      {button}
      <span
        id={tooltipId}
        role="tooltip"
        className={styles.tooltip}
        hidden={isTooltipDismissed}
      >
        {missingTooltipText}
      </span>
    </span>
  );
};

export default InvitationLetterButton;
