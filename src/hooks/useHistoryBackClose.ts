import { useEffect, useRef } from 'react';

let modalTokenCounter = 0;

/**
 * Integrates a modal, lightbox, or drawer with the browser/mobile Back button.
 *
 * - Opening the overlay pushes a lightweight history marker so pressing the
 *   mobile hardware/gesture Back button closes the overlay instead of leaving
 *   the current page or exiting the website.
 * - Closing the overlay via UI buttons pops the marker cleanly (only if it is
 *   still the active top history entry, so navigating to a new route while
 *   closing never interferes with forward navigation).
 */
export function useHistoryBackClose(
  isOpen: boolean,
  onClose: () => void,
  keyPrefix = 'modal'
): void {
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  const activeTokenRef = useRef<string | null>(null);
  const closedByPopstateRef = useRef(false);

  useEffect(() => {
    if (isOpen) {
      closedByPopstateRef.current = false;

      if (!activeTokenRef.current) {
        modalTokenCounter += 1;
        const token = `${keyPrefix}-${modalTokenCounter}-${Date.now()}`;
        activeTokenRef.current = token;

        try {
          const currentState =
            window.history.state && typeof window.history.state === 'object'
              ? window.history.state
              : {};
          window.history.pushState(
            { ...currentState, __modalId: token },
            '',
            window.location.href
          );
        } catch {
          // Ignore SecurityError in restricted environments
          activeTokenRef.current = null;
        }
      }

      const handlePopState = (event: PopStateEvent) => {
        const token = activeTokenRef.current;
        if (!token) return;

        const nextModalId =
          event.state && typeof event.state === 'object'
            ? (event.state as { __modalId?: string }).__modalId
            : undefined;

        if (nextModalId !== token) {
          closedByPopstateRef.current = true;
          activeTokenRef.current = null;
          onCloseRef.current();
        }
      };

      window.addEventListener('popstate', handlePopState);
      return () => {
        window.removeEventListener('popstate', handlePopState);
      };
    }

    // Transitioned to closed: pop our temporary history marker if still on top
    const token = activeTokenRef.current;
    if (token && !closedByPopstateRef.current) {
      activeTokenRef.current = null;
      const topModalId =
        window.history.state && typeof window.history.state === 'object'
          ? (window.history.state as { __modalId?: string }).__modalId
          : undefined;

      if (topModalId === token) {
        window.history.back();
      }
    } else {
      activeTokenRef.current = null;
      closedByPopstateRef.current = false;
    }
  }, [isOpen, keyPrefix]);
}
