import { create } from 'zustand';

export const useAppStore = create((set) => ({
  isInitialized: false,
  isOnline: typeof navigator !== 'undefined' ? navigator.onLine : true,
  notification: null,

  setInitialized: (isInitialized) => set({ isInitialized }),
  setOnline: (isOnline) => set({ isOnline }),
  showNotification: (message, tone = 'info') =>
    set({
      notification: {
        id: String(Date.now()),
        message,
        tone,
      },
    }),
  clearNotification: () => set({ notification: null }),
}));
