import { lazy, Suspense } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { Spinner } from '@/components';
import { TVLayout } from '@/layouts';
import { ROUTES } from '@/utils';

const HomePage = lazy(() => import('@/features/home/HomePage'));
const MoviesPage = lazy(() => import('@/features/movies/MoviesPage'));
const SeriesPage = lazy(() => import('@/features/series/SeriesPage'));
const SearchPage = lazy(() => import('@/features/search/SearchPage'));
const MovieDetailsPage = lazy(() => import('@/features/details/MovieDetailsPage'));
const SeriesDetailsPage = lazy(() => import('@/features/details/SeriesDetailsPage'));
const SettingsPage = lazy(() => import('@/features/settings/SettingsPage'));
const NotFoundPage = lazy(() => import('@/features/not-found/NotFoundPage'));

function withSuspense(element) {
  return <Suspense fallback={<Spinner />}>{element}</Suspense>;
}

const router = createBrowserRouter([
  {
    path: ROUTES.HOME,
    element: <TVLayout />,
    children: [
      {
        index: true,
        element: withSuspense(<HomePage />),
      },
      {
        path: 'movies',
        element: withSuspense(<MoviesPage />),
      },
      {
        path: 'movies/:id',
        element: withSuspense(<MovieDetailsPage />),
      },
      {
        path: 'series',
        element: withSuspense(<SeriesPage />),
      },
      {
        path: 'series/:id',
        element: withSuspense(<SeriesDetailsPage />),
      },
      {
        path: 'search',
        element: withSuspense(<SearchPage />),
      },
      {
        path: 'settings',
        element: withSuspense(<SettingsPage />),
      },
      {
        path: '*',
        element: withSuspense(<NotFoundPage />),
      },
    ],
  },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
