import { useCallback } from 'react';
import { useFocusable } from '@noriginmedia/norigin-spatial-navigation';
import { useNavigationStore } from '@/store';

export function useTVFocus(options = {}) {
  const {
    focusKey,
    section,
    focusable = true,
    saveLastFocusedChild = true,
    trackChildren = false,
    autoRestoreFocus = true,
    isFocusBoundary = false,
    focusBoundaryDirections,
    preferredChildFocusKey,
    scrollIntoViewOnFocus = false,
    extraProps,
    onEnterPress,
    onFocus,
    onBlur,
    onArrowPress,
  } = options;

  const setActiveFocus = useNavigationStore((state) => state.setActiveFocus);

  const handleFocus = useCallback(
    (layout, props, details) => {
      if (focusKey) {
        setActiveFocus(focusKey, section);
      }

      if (scrollIntoViewOnFocus && layout.node instanceof HTMLElement) {
        layout.node.scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
          inline: 'nearest',
        });
      }

      onFocus?.(layout, props, details);
    },
    [focusKey, section, scrollIntoViewOnFocus, setActiveFocus, onFocus],
  );

  return useFocusable({
    focusKey,
    focusable,
    saveLastFocusedChild,
    trackChildren,
    autoRestoreFocus,
    isFocusBoundary,
    focusBoundaryDirections,
    preferredChildFocusKey,
    extraProps,
    onEnterPress,
    onFocus: handleFocus,
    onBlur,
    onArrowPress,
  });
}
