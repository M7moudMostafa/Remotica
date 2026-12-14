import { useEffect } from 'react';
import { setFocus, useFocusable } from '@noriginmedia/norigin-spatial-navigation';
import { useNavigationStore } from '@/store';

export function useFocusTrap({ trapId, active, initialFocusKey }) {
  const pushFocusTrap = useNavigationStore((state) => state.pushFocusTrap);
  const popFocusTrap = useNavigationStore((state) => state.popFocusTrap);

  const focusable = useFocusable({
    focusKey: trapId,
    isFocusBoundary: active,
    trackChildren: true,
    saveLastFocusedChild: true,
    autoRestoreFocus: true,
    preferredChildFocusKey: initialFocusKey,
  });

  useEffect(() => {
    if (!active) return;

    pushFocusTrap(trapId);
    const frameId = requestAnimationFrame(() => {
      setFocus(initialFocusKey ?? trapId);
    });

    return () => {
      cancelAnimationFrame(frameId);
      const restoreKey = popFocusTrap(trapId);
      if (restoreKey) {
        requestAnimationFrame(() => {
          setFocus(restoreKey);
        });
      }
    };
  }, [active, trapId, initialFocusKey, pushFocusTrap, popFocusTrap]);

  return focusable;
}
