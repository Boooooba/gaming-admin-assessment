import { Chip } from '@mui/material';
import type { RaffleStatus } from '../../model/types';
import { STATUS_COLOR } from '../../model/constants';

interface Props {
  status: RaffleStatus;
}

const STATUS_LABEL: Record<RaffleStatus, string> = {
  draft: 'Draft',
  active: 'Active',
  drawn: 'Drawn',
  cancelled: 'Cancelled',
};

export function RaffleStatusChip({ status }: Props) {
  return (
    <Chip
      label={STATUS_LABEL[status]}
      color={STATUS_COLOR[status]}
      size="small"
      variant={status === 'active' ? 'filled' : 'outlined'}
    />
  );
}
