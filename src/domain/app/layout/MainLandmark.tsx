import React from 'react';

import { MAIN_CONTENT_ID } from '../../constants';

type MainLandmarkProps = Readonly<{
  children: React.ReactNode;
  className?: string;
}>;

/**
 * Renders the primary `<main>` landmark and skip-link focus target (`#main-content`).
 */
function MainLandmark({ children, className }: MainLandmarkProps) {
  return (
    <main className={className} id={MAIN_CONTENT_ID} tabIndex={-1}>
      {children}
    </main>
  );
}

export default MainLandmark;
