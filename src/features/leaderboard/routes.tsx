import { lazy } from 'react';
import type { RouteObject } from 'react-router-dom';

const LeaderboardListPage = lazy(() => import('./ui/LeaderboardListPage'));
const LeaderboardCreatePage = lazy(() => import('./ui/LeaderboardCreatePage'));
const LeaderboardDetailPage = lazy(() => import('./ui/LeaderboardDetailPage'));
const LeaderboardEditPage = lazy(() => import('./ui/LeaderboardEditPage'));

export const leaderboardRoutes: RouteObject[] = [
  {
    index: true,
    element: <LeaderboardListPage />,
    handle: { crumb: 'List' },
  },
  {
    path: 'create',
    element: <LeaderboardCreatePage />,
    handle: { crumb: 'Create' },
  },
  {
    path: ':id',
    element: <LeaderboardDetailPage />,
    handle: { crumb: 'Detail' },
  },
  {
    path: ':id/edit',
    element: <LeaderboardEditPage />,
    handle: { crumb: 'Edit' },
  },
];
