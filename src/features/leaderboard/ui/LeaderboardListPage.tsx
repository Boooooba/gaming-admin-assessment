import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
} from '@mui/material';
import { Add as AddIcon, Edit as EditIcon, Visibility as VisibilityIcon, Delete as DeleteIcon } from '@mui/icons-material';
import { IconButton, Tooltip } from '@mui/material';
import { PageHeader } from '@/shared/ui/components/PageHeader';
import { DataTable } from '@/shared/ui/components/DataTable/DataTable';
import type { ColumnDef } from '@/shared/ui/components/DataTable/types';
import { ConfirmDialog } from '@/shared/ui/components/ConfirmDialog';
import { LeaderboardStatusChip } from './components/LeaderboardStatusChip';
import {
  useLeaderboards,
  useDeleteLeaderboard,
  useBulkDeleteLeaderboards,
  useBulkUpdateLeaderboardStatus,
} from '../api/leaderboardQueries';
import { LEADERBOARD_PATHS } from '../model/constants';
import type { Leaderboard } from '../model/types';
import { formatDate } from '@/shared/lib/formatters';

export default function LeaderboardListPage() {
  const navigate = useNavigate();
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [sortField, setSortField] = useState('createdAt');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');
  const [statusFilter, setStatusFilter] = useState('');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const { data, isLoading } = useLeaderboards({
    page,
    pageSize,
    sortField,
    sortDirection,
    status: statusFilter || undefined,
  });

  const { mutate: deleteLb } = useDeleteLeaderboard();
  const { mutate: bulkDelete } = useBulkDeleteLeaderboards();
  const { mutate: bulkUpdateStatus } = useBulkUpdateLeaderboardStatus();

  const columns: ColumnDef<Leaderboard>[] = [
    { field: 'id', headerName: 'ID', renderCell: (row) => (
      <span title={row.id} style={{ fontFamily: 'monospace', fontSize: '0.75rem' }}>
        {row.id.slice(0, 8)}…
      </span>
    )},
    { field: 'title', headerName: 'Title', sortable: true },
    {
      field: 'status',
      headerName: 'Status',
      sortable: true,
      renderCell: (row) => <LeaderboardStatusChip status={row.status} />,
    },
    {
      field: 'scoringType',
      headerName: 'Type',
      sortable: true,
      renderCell: (row) => row.scoringType.charAt(0).toUpperCase() + row.scoringType.slice(1),
    },
    {
      field: 'startDate',
      headerName: 'Start',
      sortable: true,
      renderCell: (row) => formatDate(row.startDate),
    },
    {
      field: 'endDate',
      headerName: 'End',
      sortable: true,
      renderCell: (row) => formatDate(row.endDate),
    },
    {
      field: 'maxParticipants',
      headerName: 'Max',
      sortable: true,
    },
    {
      field: 'createdAt',
      headerName: 'Created',
      sortable: true,
      renderCell: (row) => formatDate(row.createdAt),
    },
    {
      field: 'actions',
      headerName: 'Actions',
      renderCell: (row) => (
        <Box sx={{ display: 'flex', gap: 0.5 }}>
          <Tooltip title="View">
            <IconButton size="small" onClick={(e) => { e.stopPropagation(); navigate(LEADERBOARD_PATHS.detail(row.id)); }}>
              <VisibilityIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Edit">
            <IconButton size="small" onClick={(e) => { e.stopPropagation(); navigate(LEADERBOARD_PATHS.edit(row.id)); }}>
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
        title="Leaderboards"
        subtitle={`${data?.totalCount ?? 0} total`}
        actions={
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => navigate(LEADERBOARD_PATHS.create)}
          >
            Create Leaderboard
          </Button>
        }
      />

      <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
        <FormControl size="small" sx={{ minWidth: 160 }}>
          <InputLabel>Status</InputLabel>
          <Select
            value={statusFilter}
            label="Status"
            onChange={(e) => { setStatusFilter(e.target.value); setPage(0); }}
          >
            <MenuItem value="">All</MenuItem>
            <MenuItem value="draft">Draft</MenuItem>
            <MenuItem value="active">Active</MenuItem>
            <MenuItem value="completed">Completed</MenuItem>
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
        selectedIds={selectedIds}
        onSelectionChange={setSelectedIds}
        bulkActions={[
          {
            label: 'Set Draft',
            color: 'warning',
            onClick: (ids) => {
              bulkUpdateStatus({ ids, status: 'draft' }, { onSuccess: () => setSelectedIds([]) });
            },
          },
          {
            label: 'Set Active',
            color: 'primary',
            onClick: (ids) => {
              bulkUpdateStatus({ ids, status: 'active' }, { onSuccess: () => setSelectedIds([]) });
            },
          },
          {
            label: 'Set Completed',
            color: 'primary',
            onClick: (ids) => {
              bulkUpdateStatus({ ids, status: 'completed' }, { onSuccess: () => setSelectedIds([]) });
            },
          },
          {
            label: 'Delete Selected',
            color: 'error',
            onClick: (ids) => {
              bulkDelete(ids, { onSuccess: () => setSelectedIds([]) });
            },
          },
        ]}
        emptyMessage="No leaderboards found"
        onRowClick={(row) => navigate(LEADERBOARD_PATHS.detail(row.id))}
      />

      <ConfirmDialog
        open={!!deleteId}
        title="Delete Leaderboard"
        message="Are you sure you want to delete this leaderboard? This action cannot be undone."
        onConfirm={() => {
          if (deleteId) deleteLb(deleteId);
          setDeleteId(null);
        }}
        onCancel={() => setDeleteId(null)}
      />
    </Box>
  );
}
