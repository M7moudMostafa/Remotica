import { create } from 'zustand';

export const useMediaStore = create((set) => ({
  collections: {},
  previewTitle: null,
  selectedDetail: null,
  detailStatus: 'idle',
  detailError: null,
  activeGenre: null,

  setCollectionLoading: (key) =>
    set((state) => ({
      collections: {
        ...state.collections,
        [key]: {
          items: state.collections[key]?.items ?? [],
          status: 'loading',
          error: null,
          nextPageToken: state.collections[key]?.nextPageToken,
        },
      },
    })),

  setCollectionSuccess: (key, items, nextPageToken) =>
    set((state) => ({
      collections: {
        ...state.collections,
        [key]: {
          items,
          status: 'success',
          error: null,
          nextPageToken,
        },
      },
    })),

  setCollectionError: (key, error) =>
    set((state) => ({
      collections: {
        ...state.collections,
        [key]: {
          items: state.collections[key]?.items ?? [],
          status: 'error',
          error,
        },
      },
    })),

  setPreviewTitle: (previewTitle) => set({ previewTitle }),

  setDetailLoading: () =>
    set({
      detailStatus: 'loading',
      detailError: null,
    }),

  setDetailSuccess: (selectedDetail) =>
    set({
      selectedDetail,
      detailStatus: 'success',
      detailError: null,
    }),

  setDetailError: (detailError) =>
    set({
      detailStatus: 'error',
      detailError,
    }),

  clearSelectedDetail: () =>
    set({
      selectedDetail: null,
      detailStatus: 'idle',
      detailError: null,
    }),

  setActiveGenre: (activeGenre) => set({ activeGenre }),
}));
