import React from 'react';
import { useInRouterContext, useLocation } from 'react-router';

import { RESET_FOCUS_ID } from './constants';

const ResetFocusInner = ({
  pathname,
}: {
  pathname?: string;
}): React.ReactElement => {
  const node = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const isClient = globalThis.window !== undefined;
    if (isClient) {
      node.current?.focus();
    }
  }, [pathname]);

  return <div ref={node} tabIndex={-1} id={RESET_FOCUS_ID} />;
};

const ResetFocusWithRouter = (): React.ReactElement => {
  const { pathname } = useLocation();
  return <ResetFocusInner pathname={pathname} />;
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
