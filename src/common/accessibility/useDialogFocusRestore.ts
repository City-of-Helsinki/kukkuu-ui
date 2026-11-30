import type React from 'react';
import { useEffect, useLayoutEffect, useRef } from 'react';

/**
 * Captures the currently focused element when a modal/dialog opens so that
 * focus can be restored to it upon closing (e.g. via HDS Dialog's `focusAfterCloseRef`).
 *
 * When `externalRef` is provided (such as across sequential modals), that ref is
 * returned as-is so focus returns to the original page trigger rather than a
 * detached button inside an intermediate modal.
 *
 * When `restoreOnUnmount` is `true`, restores focus to the captured element on
 * unmount if focus has fallen back to `document.body`.
 */
export const useDialogFocusRestore = (
  isOpen: boolean,
  externalRef?: React.RefObject<HTMLElement | null>,
  restoreOnUnmount = false
): React.RefObject<HTMLElement | null> => {
  const internalRef = useRef<HTMLElement | null>(null);
  const targetRef = externalRef ?? internalRef;

  useLayoutEffect(() => {
    if (isOpen && !externalRef) {
      internalRef.current =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;
    }
  }, [isOpen, externalRef]);

  useEffect(() => {
    if (!restoreOnUnmount) return;

    const opener = targetRef.current;
    return () => {
      queueMicrotask(() => {
        if (
          opener?.isConnected &&
          (!document.activeElement || document.activeElement === document.body)
        ) {
          opener.focus();
        }
      });
    };
  }, [isOpen, restoreOnUnmount, targetRef]);

  return targetRef;
};

export default useDialogFocusRestore;
