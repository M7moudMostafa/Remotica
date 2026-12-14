import { REMOTE_ACTIONS } from '@/types';

const KEY_NAME_MAP = {
  ArrowUp: REMOTE_ACTIONS.UP,
  ArrowDown: REMOTE_ACTIONS.DOWN,
  ArrowLeft: REMOTE_ACTIONS.LEFT,
  ArrowRight: REMOTE_ACTIONS.RIGHT,
  Enter: REMOTE_ACTIONS.SELECT,
  ' ': REMOTE_ACTIONS.SELECT,
  Escape: REMOTE_ACTIONS.BACK,
  Backspace: REMOTE_ACTIONS.BACK,
  BrowserBack: REMOTE_ACTIONS.BACK,
  GoBack: REMOTE_ACTIONS.BACK,
  Home: REMOTE_ACTIONS.HOME,
  BrowserHome: REMOTE_ACTIONS.HOME,
  MediaPlayPause: REMOTE_ACTIONS.PLAY_PAUSE,
  MediaPlay: REMOTE_ACTIONS.PLAY,
  MediaPause: REMOTE_ACTIONS.PAUSE,
  MediaFastForward: REMOTE_ACTIONS.FAST_FORWARD,
  MediaRewind: REMOTE_ACTIONS.REWIND,
};

const LEGACY_KEYCODE_MAP = {
  38: REMOTE_ACTIONS.UP,
  40: REMOTE_ACTIONS.DOWN,
  37: REMOTE_ACTIONS.LEFT,
  39: REMOTE_ACTIONS.RIGHT,
  13: REMOTE_ACTIONS.SELECT,
  27: REMOTE_ACTIONS.BACK,
  8: REMOTE_ACTIONS.BACK,
  461: REMOTE_ACTIONS.BACK,
  10009: REMOTE_ACTIONS.BACK,
  36: REMOTE_ACTIONS.HOME,
  179: REMOTE_ACTIONS.PLAY_PAUSE,
  10252: REMOTE_ACTIONS.PLAY_PAUSE,
  415: REMOTE_ACTIONS.PLAY,
  19: REMOTE_ACTIONS.PAUSE,
  417: REMOTE_ACTIONS.FAST_FORWARD,
  412: REMOTE_ACTIONS.REWIND,
};

export function resolveRemoteAction(event) {
  const byKey = KEY_NAME_MAP[event.key];
  if (byKey) return byKey;

  const byCode = LEGACY_KEYCODE_MAP[event.keyCode];
  if (byCode) return byCode;

  return null;
}

export function isEditableElement(target) {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable;
}
