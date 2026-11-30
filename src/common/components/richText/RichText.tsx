import React from 'react';
import { HtmlToReact } from '@city-of-helsinki/react-helsinki-headless-cms';
import { IconLinkExternal, IconSize } from 'hds-react';
import { useTranslation } from 'react-i18next';

import Link from '../link/Link';
import { getNodeText } from '../../commonUtils';
import { isInternalHref } from '../../route/utils/isInternalHref';
import { stripTrailingPunctuation } from '../../utils/urlUtils';
import styles from './RichText.module.scss';

const HTML_TAG_REGEX = /<\/?[a-z][a-z0-9-]*(?:[\s/][^>]*)?>/i;
const URL_REGEX = /(https?:\/\/[^\s<>"']+)/gi;

/**
 * Link wrapper used by {@link RichText} for both HTML `<a>` elements and
 * auto-linked plain-text URLs. Internal routes use React Router SPA
 * navigation without a `target`, while external links open in a new tab with
 * `rel="noopener noreferrer"`, a decorative {@link IconLinkExternal}, and an
 * accessible `aria-label` announcing the new tab and external site.
 *
 * @param props - Anchor/link props forwarded to {@link Link}.
 */
const RichTextLink: React.FC<React.ComponentProps<typeof Link>> = ({
  href,
  children,
  'aria-label': ariaLabel,
  ...props
}) => {
  const { t } = useTranslation();
  const isInternal = isInternalHref(href);

  if (isInternal) {
    return (
      <Link href={href} aria-label={ariaLabel} {...props}>
        {children}
      </Link>
    );
  }

  const baseLabel = (ariaLabel ?? getNodeText(children)).trim();
  const externalNotice = `${t('common.openInNewTabAriaLabel')}. ${t(
    'common.openInExternalDomainAriaLabel'
  )}`;
  const externalAriaLabel = baseLabel
    ? `${baseLabel}. ${externalNotice}`
    : externalNotice;

  return (
    <Link
      href={href}
      {...props}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={externalAriaLabel}
    >
      {children}
      <IconLinkExternal
        size={IconSize.ExtraSmall}
        aria-hidden="true"
        className={styles.externalLinkIcon}
      />
    </Link>
  );
};

/**
 * Splits a plain-text line on bare `http://` / `https://` URLs and wraps each
 * URL in {@link RichTextLink}. Trailing sentence punctuation is excluded from
 * the `href` and preserved as plain text after the link, while balanced
 * closing parentheses that belong to the URL are preserved.
 *
 * @param line - Single plain-text line to linkify.
 * @returns Array of text nodes and link elements.
 */
const linkifyLine = (line: string): React.ReactNode[] => {
  let offset = 0;

  return line.split(URL_REGEX).map((part) => {
    const startOffset = offset;
    offset += part.length;

    if (!/^https?:\/\//i.test(part)) {
      return part;
    }
    const cleanUrl = stripTrailingPunctuation(part);
    const trailing = part.slice(cleanUrl.length);

    return (
      <React.Fragment key={`url-${startOffset}-${cleanUrl}`}>
        <RichTextLink href={cleanUrl}>{cleanUrl}</RichTextLink>
        {trailing}
      </React.Fragment>
    );
  });
};

export type RichTextProps = {
  /** Raw HTML or plain-text content to render. */
  text: string;
};

/**
 * Renders dynamic text content that may be either HTML markup or plain text.
 *
 * Why: Standard newline-to-paragraph helpers (`Paragraph` / `nlToParagraph`)
 * escape HTML tags as literal text, and web browsers (including mobile Chrome)
 * do not automatically convert bare plain-text URLs inside `<p>` tags into
 * clickable links. Conversely, passing plain text directly to `HtmlToReact`
 * collapses newline paragraph breaks and leaves bare URLs unlinked.
 *
 * What it does:
 * - If `text` contains HTML tags, renders it via `HtmlToReact` (which sanitizes
 *   HTML with `DOMPurify`) and maps `<a>` elements to the app's universal
 *   {@link Link} component so internal routes use React Router navigation.
 * - If `text` is plain text, splits it on newlines into `<p>` elements and
 *   auto-links bare `http://` / `https://` URLs using {@link Link} and
 *   {@link isInternalHref}.
 */
const RichText: React.FC<RichTextProps> = ({ text }) => {
  if (HTML_TAG_REGEX.test(text)) {
    return <HtmlToReact components={{ a: RichTextLink }}>{text}</HtmlToReact>;
  }

  let lineOffset = 0;

  return (
    <>
      {(text || '').split(/\r?\n/g).map((line) => {
        const startOffset = lineOffset;
        lineOffset += line.length + 1;

        return <p key={`line-${startOffset}`}>{linkifyLine(line)}</p>;
      })}
    </>
  );
};

export default RichText;
