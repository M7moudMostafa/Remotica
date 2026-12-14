import { useEffect, useRef } from 'react';
import { REMOTE_ACTIONS } from '@/types';
import { isEditableElement, resolveRemoteAction } from '@/utils';

export function useRemoteControl(handlers) {
  const handlersRef = useRef(handlers);

  useEffect(() => {
    handlersRef.current = handlers;
  });

  const enabled = handlers.enabled ?? true;

  useEffect(() => {
    if (!enabled) return;

    const handleKeyDown = (event) => {
      const action = resolveRemoteAction(event);
      if (!action) return;

      if (isEditableElement(event.target) && (event.key === 'Backspace' || event.key === ' ')) {
        return;
      }

      const current = handlersRef.current;
      current.onAction?.(action, event);

      switch (action) {
        case REMOTE_ACTIONS.BACK:
          if (current.onBack) {
            event.preventDefault();
            current.onBack();
          }
          break;
        case REMOTE_ACTIONS.HOME:
          if (current.onHome) {
            event.preventDefault();
            current.onHome();
          }
          break;
        case REMOTE_ACTIONS.PLAY_PAUSE:
          if (current.onPlayPause) {
            event.preventDefault();
            current.onPlayPause();
          }
          break;
        case REMOTE_ACTIONS.PLAY:
          if (current.onPlay) {
            event.preventDefault();
            current.onPlay();
          }
          break;
        case REMOTE_ACTIONS.PAUSE:
          if (current.onPause) {
            event.preventDefault();
            current.onPause();
          }
          break;
        case REMOTE_ACTIONS.FAST_FORWARD:
          if (current.onFastForward) {
            event.preventDefault();
            current.onFastForward();
          }
          break;
        case REMOTE_ACTIONS.REWIND:
          if (current.onRewind) {
            event.preventDefault();
            current.onRewind();
          }
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [enabled]);
}
