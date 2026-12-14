import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const MAX_RECENT_SEARCHES = 8;

export const useSearchStore = create(
  persist(
    (set) => ({
      query: '',
      results: [],
      status: 'idle',
      error: null,
      recentSearches: [],

      setQuery: (query) => set({ query }),

      appendCharacter: (char) =>
        set((state) => ({
          query: state.query + char,
        })),

      deleteLastCharacter: () =>
        set((state) => ({
          query: state.query.slice(0, -1),
        })),

      clearQuery: () =>
        set({
          query: '',
          results: [],
          status: 'idle',
          error: null,
        }),

      setSearchLoading: () =>
        set({
          status: 'loading',
          error: null,
        }),

      setSearchSuccess: (results) =>
        set({
          results,
          status: 'success',
          error: null,
        }),

      setSearchError: (error) =>
        set({
          status: 'error',
          error,
        }),

      addRecentSearch: (term) =>
        set((state) => {
          const normalized = term.trim();
          if (!normalized) return state;
          const filtered = state.recentSearches.filter(
            (item) => item.toLowerCase() !== normalized.toLowerCase(),
          );
          return {
            recentSearches: [normalized, ...filtered].slice(0, MAX_RECENT_SEARCHES),
          };
        }),

      clearRecentSearches: () => set({ recentSearches: [] }),
    }),
    {
      name: 'remotica-search-history',
      partialize: (state) => ({ recentSearches: state.recentSearches }),
    },
  ),
);
