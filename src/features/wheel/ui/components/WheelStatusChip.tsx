import { Chip } from '@mui/material';
import type { WheelStatus } from '../../model/types';
import { STATUS_COLOR } from '../../model/constants';

interface Props {
  status: WheelStatus;
}

const STATUS_LABEL: Record<WheelStatus, string> = {
  draft: 'Draft',
  active: 'Active',
  inactive: 'Inactive',
};

export function WheelStatusChip({ status }: Props) {
  return (
    <Chip
      label={STATUS_LABEL[status]}
      color={STATUS_COLOR[status]}
      size="small"
      variant={status === 'active' ? 'filled' : 'outlined'}
    />
  );
}
