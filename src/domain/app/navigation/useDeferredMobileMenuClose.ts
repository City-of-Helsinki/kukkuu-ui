import { useCallback, useEffect, useRef } from 'react';

import { closeMobileMenu } from './navigationUtils';

/**
 * Schedules closing the HDS mobile menu on the next animation frame + macrotask
 * so an open HDS ActionBarItem dropdown can finish unmounting its capture-phase
 * document click listener first. Cancels any pending timers on re-schedule or unmount.
 */
export function useDeferredMobileMenuClose(): () => void {
  const rafRef = useRef<number | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cancelPending = useCallback(() => {
    if (rafRef.current !== null) {
      globalThis.cancelAnimationFrame?.(rafRef.current);
      rafRef.current = null;
    }
    if (timeoutRef.current !== null) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  useEffect(() => cancelPending, [cancelPending]);

  return useCallback(() => {
    cancelPending();

    const scheduleTimeout = () => {
      timeoutRef.current = setTimeout(() => {
        timeoutRef.current = null;
        closeMobileMenu();
      }, 0);
    };

    if (typeof globalThis.requestAnimationFrame === 'function') {
      rafRef.current = globalThis.requestAnimationFrame(() => {
        rafRef.current = null;
        scheduleTimeout();
      });
    } else {
      scheduleTimeout();
    }
  }, [cancelPending]);
}
