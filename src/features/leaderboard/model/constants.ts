import { EmojiEvents as EmojiEventsIcon } from '@mui/icons-material';
import type { ComponentType } from 'react';
import type { SelectOption } from '@/shared/ui/components/FormFields/SelectInput';
import type { LeaderboardStatus, ScoringType } from './types';

export const LEADERBOARD_PATHS = {
  root: 'leaderboards',
  list: '/leaderboards',
  create: '/leaderboards/create',
  detail: (id: string) => `/leaderboards/${id}`,
  edit: (id: string) => `/leaderboards/${id}/edit`,
} as const;

export const LEADERBOARD_NAV: {
  path: string;
  label: string;
  Icon: ComponentType;
} = {
  path: LEADERBOARD_PATHS.root,
  label: 'Leaderboards',
  Icon: EmojiEventsIcon,
};

export const STATUS_OPTIONS: SelectOption[] = [
  { value: 'draft', label: 'Draft' },
  { value: 'active', label: 'Active' },
  { value: 'completed', label: 'Completed' },
];

export const SCORING_TYPE_OPTIONS: SelectOption[] = [
  { value: 'points', label: 'Points' },
  { value: 'wins', label: 'Wins' },
  { value: 'wagered', label: 'Wagered' },
];

export const PRIZE_TYPE_OPTIONS: SelectOption[] = [
  { value: 'coins', label: 'Coins' },
  { value: 'freeSpin', label: 'Free Spins' },
  { value: 'bonus', label: 'Bonus' },
];

export const STATUS_COLOR: Record<LeaderboardStatus, 'default' | 'primary' | 'success' | 'warning' | 'error'> = {
  draft: 'default',
  active: 'success',
  completed: 'primary',
};

export const SCORING_LABEL: Record<ScoringType, string> = {
  points: 'Points',
  wins: 'Wins',
  wagered: 'Wagered',
};

export const DEFAULT_PRIZE = {
  id: '',
  rank: 1,
  name: '',
  type: 'coins' as const,
  amount: 0,
  imageUrl: '',
};
