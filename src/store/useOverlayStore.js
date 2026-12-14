import { create } from 'zustand';

export const useOverlayStore = create((set) => ({
  activeOverlay: null,
  payload: null,

  openOverlay: (activeOverlay, payload = {}) =>
    set({
      activeOverlay,
      payload,
    }),

  closeOverlay: () =>
    set({
      activeOverlay: null,
      payload: null,
    }),
}));
