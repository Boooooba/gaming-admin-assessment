import { ConfirmationNumber as ConfirmationNumberIcon } from '@mui/icons-material';
import type { ComponentType } from 'react';
import type { SelectOption } from '@/shared/ui/components/FormFields/SelectInput';
import type { RaffleStatus } from './types';

export const RAFFLE_PATHS = {
  root: 'raffles',
  list: '/raffles',
  create: '/raffles/create',
  detail: (id: string) => `/raffles/${id}`,
  edit: (id: string) => `/raffles/${id}/edit`,
} as const;

export const RAFFLE_NAV: {
  path: string;
  label: string;
  Icon: ComponentType;
} = {
  path: RAFFLE_PATHS.root,
  label: 'Raffles',
  Icon: ConfirmationNumberIcon,
};

export const STATUS_OPTIONS: SelectOption[] = [
  { value: 'draft', label: 'Draft' },
  { value: 'active', label: 'Active' },
  { value: 'drawn', label: 'Drawn' },
  { value: 'cancelled', label: 'Cancelled' },
];

export const PRIZE_TYPE_OPTIONS: SelectOption[] = [
  { value: 'coins', label: 'Coins' },
  { value: 'freeSpin', label: 'Free Spins' },
  { value: 'bonus', label: 'Bonus' },
];

export const STATUS_COLOR: Record<
  RaffleStatus,
  'default' | 'primary' | 'success' | 'warning' | 'error'
> = {
  draft: 'default',
  active: 'success',
  drawn: 'primary',
  cancelled: 'error',
};

export const DEFAULT_PRIZE = {
  id: '',
  name: '',
  type: 'coins' as const,
  amount: 0,
  quantity: 1,
  imageUrl: '',
};
