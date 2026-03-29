import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Button, FormControl, IconButton, InputLabel, MenuItem, Select, Tooltip } from '@mui/material';
import { Add as AddIcon, Edit as EditIcon, Visibility as VisibilityIcon, Delete as DeleteIcon } from '@mui/icons-material';
import { PageHeader } from '@/shared/ui/components/PageHeader';
import { DataTable } from '@/shared/ui/components/DataTable/DataTable';
import type { ColumnDef } from '@/shared/ui/components/DataTable/types';
import { ConfirmDialog } from '@/shared/ui/components/ConfirmDialog';
import { WheelStatusChip } from './components/WheelStatusChip';
import { useWheels, useDeleteWheel } from '../api/wheelQueries';
import { WHEEL_PATHS } from '../model/constants';
import type { Wheel } from '../model/types';
import { formatDate } from '@/shared/lib/formatters';

export default function WheelListPage() {
  const navigate = useNavigate();
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [sortField, setSortField] = useState('createdAt');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');
  const [statusFilter, setStatusFilter] = useState('');
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const { data, isLoading } = useWheels({ page, pageSize, sortField, sortDirection, status: statusFilter || undefined });
  const { mutate: deleteWheel } = useDeleteWheel();

  const columns: ColumnDef<Wheel>[] = [
    { field: 'name', headerName: 'Name', sortable: true },
    { field: 'status', headerName: 'Status', sortable: true, renderCell: (row) => <WheelStatusChip status={row.status} /> },
    { field: 'segments', headerName: 'Segments', renderCell: (row) => row.segments.length },
    { field: 'maxSpinsPerUser', headerName: 'Max Spins', sortable: true },
    { field: 'spinCost', headerName: 'Spin Cost', sortable: true },
    { field: 'createdAt', headerName: 'Created', sortable: true, renderCell: (row) => formatDate(row.createdAt) },
    {
      field: 'backgroundColor',
      headerName: 'Colors',
      renderCell: (row) => (
        <Box sx={{ display: 'flex', gap: 0.5 }}>
          <Box sx={{ width: 16, height: 16, bgcolor: row.backgroundColor, border: '1px solid', borderColor: 'divider', borderRadius: 0.5 }} />
          <Box sx={{ width: 16, height: 16, bgcolor: row.borderColor, border: '1px solid', borderColor: 'divider', borderRadius: 0.5 }} />
        </Box>
      ),
    },
    {
      field: 'actions',
      headerName: 'Actions',
      renderCell: (row) => (
        <Box sx={{ display: 'flex', gap: 0.5 }}>
          <Tooltip title="View">
            <IconButton size="small" onClick={(e) => { e.stopPropagation(); navigate(WHEEL_PATHS.detail(row.id)); }}>
              <VisibilityIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Edit">
            <IconButton size="small" onClick={(e) => { e.stopPropagation(); navigate(WHEEL_PATHS.edit(row.id)); }}>
              <EditIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Delete">
            <IconButton size="small" color="error" onClick={(e) => { e.stopPropagation(); setDeleteId(row.id); }}>
              <DeleteIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </Box>
      ),
    },
  ];

  return (
    <Box>
      <PageHeader
        title="Wheels"
        subtitle={`${data?.totalCount ?? 0} total`}
        actions={
          <Button variant="contained" startIcon={<AddIcon />} onClick={() => navigate(WHEEL_PATHS.create)}>
            Create Wheel
          </Button>
        }
      />

      <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
        <FormControl size="small" sx={{ minWidth: 160 }}>
          <InputLabel>Status</InputLabel>
          <Select value={statusFilter} label="Status" onChange={(e) => { setStatusFilter(e.target.value); setPage(0); }}>
            <MenuItem value="">All</MenuItem>
            <MenuItem value="draft">Draft</MenuItem>
            <MenuItem value="active">Active</MenuItem>
            <MenuItem value="inactive">Inactive</MenuItem>
          </Select>
        </FormControl>
      </Box>

      <DataTable
        columns={columns}
        data={data?.data ?? []}
        totalCount={data?.totalCount ?? 0}
        page={page}
        pageSize={pageSize}
        onPageChange={setPage}
        onPageSizeChange={(s) => { setPageSize(s); setPage(0); }}
        onSortChange={(field, dir) => { setSortField(field); setSortDirection(dir); }}
        sortField={sortField}
        sortDirection={sortDirection}
        loading={isLoading}
        emptyMessage="No wheels found"
        onRowClick={(row) => navigate(WHEEL_PATHS.detail(row.id))}
      />

      <ConfirmDialog
        open={!!deleteId}
        title="Delete Wheel"
        message="Are you sure you want to delete this wheel?"
        onConfirm={() => { if (deleteId) deleteWheel(deleteId); setDeleteId(null); }}
        onCancel={() => setDeleteId(null)}
      />
    </Box>
  );
}
