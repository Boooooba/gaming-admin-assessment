import { lazy } from 'react';
import type { RouteObject } from 'react-router-dom';

const RaffleListPage = lazy(() => import('./ui/RaffleListPage'));
const RaffleCreatePage = lazy(() => import('./ui/RaffleCreatePage'));
const RaffleDetailPage = lazy(() => import('./ui/RaffleDetailPage'));
const RaffleEditPage = lazy(() => import('./ui/RaffleEditPage'));

export const raffleRoutes: RouteObject[] = [
  { index: true, element: <RaffleListPage />, handle: { crumb: 'List' } },
  { path: 'create', element: <RaffleCreatePage />, handle: { crumb: 'Create' } },
  { path: ':id', element: <RaffleDetailPage />, handle: { crumb: 'Detail' } },
  { path: ':id/edit', element: <RaffleEditPage />, handle: { crumb: 'Edit' } },
];
