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
  shouldReset = true,
}: {
  pathname?: string;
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

    const isClient = globalThis.window !== undefined;
    if (isClient && shouldReset) {
      node.current?.focus();
    }
  }, [pathname, shouldReset]);

  return <div ref={node} tabIndex={-1} id={RESET_FOCUS_ID} />;
};

const ResetFocusWithRouter = (): React.ReactElement => {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();
  return (
    <ResetFocusInner
      pathname={pathname}
      shouldReset={navigationType !== NavigationType.Pop}
    />
  );
};

/**
 * Ensure that browser focus returns to the top of the document on SPA route
 * changes and provides the `#reset-focus` target for the footer's Back to top action.
 */
const ResetFocus = (): React.ReactElement => {
  const inRouter = useInRouterContext();
  if (inRouter) {
    return <ResetFocusWithRouter />;
  }
  return <ResetFocusInner pathname={globalThis.window?.location?.pathname} />;
};

export default ResetFocus;
