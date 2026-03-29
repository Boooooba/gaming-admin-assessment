import { Chip } from '@mui/material';
import type { LeaderboardStatus } from '../../model/types';
import { STATUS_COLOR } from '../../model/constants';

interface Props {
  status: LeaderboardStatus;
}

const STATUS_LABEL: Record<LeaderboardStatus, string> = {
  draft: 'Draft',
  active: 'Active',
  completed: 'Completed',
};

export function LeaderboardStatusChip({ status }: Props) {
  return (
    <Chip
      label={STATUS_LABEL[status]}
      color={STATUS_COLOR[status]}
      size="small"
      variant={status === 'active' ? 'filled' : 'outlined'}
    />
  );
}
