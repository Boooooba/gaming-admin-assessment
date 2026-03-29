import { lazy } from 'react';
import type { RouteObject } from 'react-router-dom';

const WheelListPage = lazy(() => import('./ui/WheelListPage'));
const WheelCreatePage = lazy(() => import('./ui/WheelCreatePage'));
const WheelDetailPage = lazy(() => import('./ui/WheelDetailPage'));
const WheelEditPage = lazy(() => import('./ui/WheelEditPage'));

export const wheelRoutes: RouteObject[] = [
  { index: true, element: <WheelListPage />, handle: { crumb: 'List' } },
  { path: 'create', element: <WheelCreatePage />, handle: { crumb: 'Create' } },
  { path: ':id', element: <WheelDetailPage />, handle: { crumb: 'Detail' } },
  { path: ':id/edit', element: <WheelEditPage />, handle: { crumb: 'Edit' } },
];
