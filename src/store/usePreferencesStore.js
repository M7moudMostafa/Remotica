import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const DEFAULT_PREFERENCES = {
  language: 'en',
  autoplayPreviews: true,
  highContrastFocus: false,
  reducedMotion: false,
  subtitlesEnabled: false,
  maturityFilter: 'all',
};

function syncDocumentPreferences(prefs) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.dataset.highContrast = String(prefs.highContrastFocus);
  root.dataset.reducedMotion = String(prefs.reducedMotion);
  root.lang = prefs.language;
}

export const usePreferencesStore = create(
  persist(
    (set) => ({
      ...DEFAULT_PREFERENCES,

      updatePreference: (key, value) =>
        set((state) => {
          const next = {
            language: state.language,
            autoplayPreviews: state.autoplayPreviews,
            highContrastFocus: state.highContrastFocus,
            reducedMotion: state.reducedMotion,
            subtitlesEnabled: state.subtitlesEnabled,
            maturityFilter: state.maturityFilter,
            [key]: value,
          };
          syncDocumentPreferences(next);
          return { [key]: value };
        }),

      resetPreferences: () => {
        syncDocumentPreferences(DEFAULT_PREFERENCES);
        set({ ...DEFAULT_PREFERENCES });
      },
    }),
    {
      name: 'remotica-preferences',
      onRehydrateStorage: () => (state) => {
        if (state) {
          syncDocumentPreferences(state);
        }
      },
    },
  ),
);
