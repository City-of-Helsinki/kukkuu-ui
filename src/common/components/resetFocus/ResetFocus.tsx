import React from 'react';
import {
  NavigationType,
  useInRouterContext,
  useLocation,
  useNavigationType,
} from 'react-router';

import { RESET_FOCUS_ID } from './constants';

const ResetFocusInner = ({
  pathname,
  hash = '',
  shouldReset = true,
}: {
  pathname?: string;
  hash?: string;
  shouldReset?: boolean;
}): React.ReactElement => {
  const node = React.useRef<HTMLDivElement>(null);
  const hasMountedRef = React.useRef(false);
  const prevPathnameRef = React.useRef<string | undefined>(undefined);

  React.useEffect(() => {
    if (hasMountedRef.current && prevPathnameRef.current === pathname) {
      return;
    }
    hasMountedRef.current = true;
    prevPathnameRef.current = pathname;

    if (globalThis.window === undefined || !shouldReset) {
      return;
    }

    // A #hash target is scrolled into view by <ScrollRestoration />, so only move
    // keyboard focus to it (without scrolling). Otherwise reset focus to the top.
    let hashTarget: HTMLElement | null = null;
    if (hash) {
      try {
        hashTarget = document.getElementById(decodeURIComponent(hash.slice(1)));
      } catch {
        hashTarget = document.getElementById(hash.slice(1));
      }
    }

    if (hashTarget) {
      hashTarget.focus({ preventScroll: true });
    } else if (!hash) {
      node.current?.focus();
    }
  }, [pathname, hash, shouldReset]);

  return <div ref={node} tabIndex={-1} id={RESET_FOCUS_ID} />;
};

const ResetFocusWithRouter = (): React.ReactElement => {
  const { pathname, hash } = useLocation();
  const navigationType = useNavigationType();
  return (
    <ResetFocusInner
      pathname={pathname}
      hash={hash}
      shouldReset={navigationType !== NavigationType.Pop}
    />
  );
};

/**
 * Moves keyboard/screen-reader focus on SPA route changes: to the top of the
 * document (`#reset-focus`, also the footer's "Back to top" target), or to the
 * `#hash` target when the URL has one.
 *
 * Scrolling is NOT handled here: React Router's `<ScrollRestoration />` scrolls to
 * the top or `#hash` target and restores the position on `POP`. Focus is skipped
 * on `POP` (back/forward) so it does not fight the restored scroll position.
 */
const ResetFocus = (): React.ReactElement => {
  const inRouter = useInRouterContext();
  if (inRouter) {
    return <ResetFocusWithRouter />;
  }
  return (
    <ResetFocusInner
      pathname={globalThis.window?.location?.pathname}
      hash={globalThis.window?.location?.hash}
    />
  );
};

export default ResetFocus;
