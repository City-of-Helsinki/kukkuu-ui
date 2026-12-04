import * as React from 'react';
import classNames from 'classnames';
import {
  ButtonPresetTheme,
  ButtonProps,
  ButtonTheme,
  IconLinkExternal,
} from 'hds-react';
import { useTranslation } from 'react-i18next';
import 'hds-core/lib/components/button/button.css';

import { getNodeText } from '../../commonUtils';
import styles from './buttonOverrides.module.scss';

export type LinkButtonBaseProps = {
  variant?: ButtonProps['variant'] | 'primary' | 'secondary' | 'supplementary';
  theme?: ButtonPresetTheme | ButtonTheme;
  fullWidth?: boolean;
  iconStart?: React.ReactNode;
  openInNewTab?: boolean;
};

type Props = LinkButtonBaseProps & {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  as?: string | React.ComponentType<any>;
  children?: React.ReactNode;
  className?: string;
  'aria-label'?: string;
  rel?: string;
};

const LinkButtonBase = ({
  as = 'a',
  openInNewTab = false,
  variant,
  theme,
  fullWidth = false,
  iconStart,
  children,
  className,
  'aria-label': ariaLabel,
  rel,
  ...delegated
}: Props) => {
  const { t } = useTranslation();
  const rawBaseLabel = ariaLabel ?? getNodeText(children);
  const baseLabel =
    typeof rawBaseLabel === 'string' || typeof rawBaseLabel === 'number'
      ? String(rawBaseLabel).trim()
      : '';
  const openInNewTabLabel = t('common.openInNewTabAriaLabel');
  const newTabAriaLabel = baseLabel
    ? `${baseLabel.replace(/\.$/, '')}. ${openInNewTabLabel}`
    : openInNewTabLabel;
  const resolvedAriaLabel = openInNewTab ? newTabAriaLabel : ariaLabel;
  const resolvedRel = openInNewTab ? (rel ?? 'noopener noreferrer') : rel;
  const externalLinkIcon = openInNewTab ? (
    <span className={classNames(styles.externalLinkIcon)} aria-hidden="true">
      <IconLinkExternal />
    </span>
  ) : null;
  return React.createElement(
    as,
    {
      ...delegated,
      ...(openInNewTab && {
        target: '_blank',
      }),
      ...(resolvedRel !== undefined && { rel: resolvedRel }),
      ...(resolvedAriaLabel !== undefined && {
        'aria-label': resolvedAriaLabel,
      }),
      className: classNames(
        className,
        'hds-button',
        variant && `hds-button--${variant}`,
        theme &&
          typeof theme === 'string' &&
          theme !== 'bus' &&
          `hds-button--theme-${theme}`,
        fullWidth && 'hds-button--fullwidth'
      ),
    },
    <>
      {iconStart}
      <span className="hds-button__label">{children}</span>
      {externalLinkIcon}
    </>
  );
};

export default LinkButtonBase;
