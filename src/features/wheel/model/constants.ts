import { SportsEsports as SportsEsportsIcon } from '@mui/icons-material';
import type { ComponentType } from 'react';
import type { SelectOption } from '@/shared/ui/components/FormFields/SelectInput';
import type { WheelStatus } from './types';

export const WHEEL_PATHS = {
  root: 'wheels',
  list: '/wheels',
  create: '/wheels/create',
  detail: (id: string) => `/wheels/${id}`,
  edit: (id: string) => `/wheels/${id}/edit`,
} as const;

export const WHEEL_NAV: {
  path: string;
  label: string;
  Icon: ComponentType;
} = {
  path: WHEEL_PATHS.root,
  label: 'Wheels',
  Icon: SportsEsportsIcon,
};

export const STATUS_OPTIONS: SelectOption[] = [
  { value: 'draft', label: 'Draft' },
  { value: 'active', label: 'Active' },
  { value: 'inactive', label: 'Inactive' },
];

export const PRIZE_TYPE_OPTIONS: SelectOption[] = [
  { value: 'coins', label: 'Coins' },
  { value: 'freeSpin', label: 'Free Spins' },
  { value: 'bonus', label: 'Bonus' },
  { value: 'nothing', label: 'Nothing' },
];

export const STATUS_COLOR: Record<
  WheelStatus,
  'default' | 'primary' | 'success' | 'warning' | 'error'
> = {
  draft: 'default',
  active: 'success',
  inactive: 'warning',
};

export const DEFAULT_SEGMENT = {
  id: '',
  label: '',
  color: '#1976d2',
  weight: 25,
  prizeType: 'coins' as const,
  prizeAmount: 100,
  imageUrl: '',
};
