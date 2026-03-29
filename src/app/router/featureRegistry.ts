import type { ComponentType } from 'react';
import type { RouteObject } from 'react-router-dom';

export interface FeatureRegistration {
  path: string;
  label: string;
  Icon: ComponentType;
  routes: RouteObject[];
}

import { leaderboardRoutes, LEADERBOARD_NAV } from '@/features/leaderboard';
import { raffleRoutes, RAFFLE_NAV } from '@/features/raffle';
import { wheelRoutes, WHEEL_NAV } from '@/features/wheel';

export const featureRegistry: FeatureRegistration[] = [
  { ...LEADERBOARD_NAV, routes: leaderboardRoutes },
  { ...RAFFLE_NAV, routes: raffleRoutes },
  { ...WHEEL_NAV, routes: wheelRoutes },
];
