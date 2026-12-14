import { create } from 'zustand';

export const useNavigationStore = create((set, get) => ({
  activeFocusKey: null,
  activeSection: 'content',
  lastFocusedBySection: {},
  focusTrapStack: [],
  isSidebarExpanded: false,

  setActiveFocus: (focusKey, section) =>
    set((state) => {
      const targetSection = section ?? state.activeSection;
      return {
        activeFocusKey: focusKey,
        activeSection: targetSection,
        lastFocusedBySection: {
          ...state.lastFocusedBySection,
          [targetSection]: focusKey,
        },
      };
    }),

  setActiveSection: (activeSection) => set({ activeSection }),

  getLastFocusedKey: (section) => get().lastFocusedBySection[section],

  setSidebarExpanded: (isSidebarExpanded) => set({ isSidebarExpanded }),

  pushFocusTrap: (trapId, restoreFocusKey) =>
    set((state) => {
      const existing = state.focusTrapStack.some((entry) => entry.trapId === trapId);
      if (existing) return state;

      return {
        focusTrapStack: [
          ...state.focusTrapStack,
          {
            trapId,
            restoreFocusKey: restoreFocusKey ?? state.activeFocusKey,
          },
        ],
      };
    }),

  popFocusTrap: (trapId) => {
    const stack = get().focusTrapStack;
    const entry = stack.find((item) => item.trapId === trapId);
    set({
      focusTrapStack: stack.filter((item) => item.trapId !== trapId),
    });
    return entry?.restoreFocusKey ?? null;
  },

  resetNavigationState: () =>
    set({
      activeFocusKey: null,
      activeSection: 'content',
      lastFocusedBySection: {},
      focusTrapStack: [],
      isSidebarExpanded: false,
    }),
}));
