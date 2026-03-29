import type { ReactNode } from 'react';

export interface ColumnDef<T> {
  field: keyof T | string;
  headerName: string;
  sortable?: boolean;
  width?: string | number;
  renderCell?: (row: T) => ReactNode;
}

export interface BulkAction {
  label: string;
  onClick: (selectedIds: string[]) => void;
  color?: 'error' | 'primary' | 'warning';
}
