export const ROUTES = {
  HOME: '/',
  MOVIES: '/movies',
  SERIES: '/series',
  TV_SHOWS: '/series',
  CATEGORIES: '/categories',
  MY_LIST: '/my-list',
  SEARCH: '/search',
  MOVIE_DETAILS: '/movies/:id',
  SERIES_DETAILS: '/series/:id',
  SETTINGS: '/settings',
};

export const getMovieDetailsPath = (id) => `/movies/${encodeURIComponent(id)}`;
export const getSeriesDetailsPath = (id) => `/series/${encodeURIComponent(id)}`;

export const FOCUS_KEYS = {
  SIDEBAR: 'SIDEBAR',
  NAV_HOME: 'NAV_HOME',
  NAV_MOVIES: 'NAV_MOVIES',
  NAV_TV_SHOWS: 'NAV_TV_SHOWS',
  NAV_CATEGORIES: 'NAV_CATEGORIES',
  NAV_MY_LIST: 'NAV_MY_LIST',
  NAV_SEARCH: 'NAV_SEARCH',
  NAV_SETTINGS: 'NAV_SETTINGS',
  HOME_PAGE: 'HOME_PAGE',
  HERO_PRIMARY_CTA: 'HERO_PRIMARY_CTA',
  HERO_DETAILS_CTA: 'HERO_DETAILS_CTA',
  MOVIES_PAGE: 'MOVIES_PAGE',
  SERIES_PAGE: 'SERIES_PAGE',
  CATEGORIES_PAGE: 'CATEGORIES_PAGE',
  MY_LIST_PAGE: 'MY_LIST_PAGE',
  SEARCH_PAGE: 'SEARCH_PAGE',
  SEARCH_INPUT: 'SEARCH_INPUT',
  DETAILS_PAGE: 'DETAILS_PAGE',
  SETTINGS_PAGE: 'SETTINGS_PAGE',
  MODAL_ROOT: 'MODAL_ROOT',
};

export const NAV_ITEMS = [
  {
    id: 'home',
    label: 'Home',
    path: ROUTES.HOME,
    focusKey: FOCUS_KEYS.NAV_HOME,
    iconName: 'home',
  },
  {
    id: 'movies',
    label: 'Movies',
    path: ROUTES.MOVIES,
    focusKey: FOCUS_KEYS.NAV_MOVIES,
    iconName: 'movies',
  },
  {
    id: 'tv_shows',
    label: 'TV Shows',
    path: ROUTES.TV_SHOWS,
    focusKey: FOCUS_KEYS.NAV_TV_SHOWS,
    iconName: 'tv_shows',
  },
  {
    id: 'categories',
    label: 'Categories',
    path: ROUTES.CATEGORIES,
    focusKey: FOCUS_KEYS.NAV_CATEGORIES,
    iconName: 'categories',
  },
  {
    id: 'my_list',
    label: 'My List',
    path: ROUTES.MY_LIST,
    focusKey: FOCUS_KEYS.NAV_MY_LIST,
    iconName: 'my_list',
  },
  {
    id: 'search',
    label: 'Search',
    path: ROUTES.SEARCH,
    focusKey: FOCUS_KEYS.NAV_SEARCH,
    iconName: 'search',
  }
];

export const BOTTOM_NAV_ITEMS = [
  {
    id: 'settings',
    label: 'Settings',
    path: ROUTES.SETTINGS,
    focusKey: FOCUS_KEYS.NAV_SETTINGS,
    iconName: 'settings',
  }
];

export const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_API_URL || 'https://api.imdbapi.dev',
  TIMEOUT_MS: 10_000,
};
