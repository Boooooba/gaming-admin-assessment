import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Button, FormControl, IconButton, InputLabel, MenuItem, Select, TextField, Tooltip } from '@mui/material';
import { Add as AddIcon, Edit as EditIcon, Visibility as VisibilityIcon, Delete as DeleteIcon } from '@mui/icons-material';
import { PageHeader } from '@/shared/ui/components/PageHeader';
import { DataTable } from '@/shared/ui/components/DataTable/DataTable';
import type { ColumnDef } from '@/shared/ui/components/DataTable/types';
import { ConfirmDialog } from '@/shared/ui/components/ConfirmDialog';
import { RaffleStatusChip } from './components/RaffleStatusChip';
import { useRaffles, useDeleteRaffle } from '../api/raffleQueries';
import { RAFFLE_PATHS } from '../model/constants';
import type { Raffle } from '../model/types';
import { formatDate } from '@/shared/lib/formatters';

export default function RaffleListPage() {
  const navigate = useNavigate();
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [sortField, setSortField] = useState('createdAt');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');
  const [statusFilter, setStatusFilter] = useState('');
  const [drawDateFrom, setDrawDateFrom] = useState('');
  const [drawDateTo, setDrawDateTo] = useState('');
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const { data, isLoading } = useRaffles({
    page,
    pageSize,
    sortField,
    sortDirection,
    status: statusFilter || undefined,
    drawDate_gte: drawDateFrom || undefined,
    drawDate_lte: drawDateTo || undefined,
  });
  const { mutate: deleteRaffle } = useDeleteRaffle();

  const columns: ColumnDef<Raffle>[] = [
    { field: 'name', headerName: 'Name', sortable: true },
    { field: 'status', headerName: 'Status', sortable: true, renderCell: (row) => <RaffleStatusChip status={row.status} /> },
    { field: 'ticketPrice', headerName: 'Ticket Price', sortable: true },
    { field: 'drawDate', headerName: 'Draw Date', sortable: true, renderCell: (row) => formatDate(row.drawDate) },
    { field: 'startDate', headerName: 'Start', sortable: true, renderCell: (row) => formatDate(row.startDate) },
    { field: 'endDate', headerName: 'End', sortable: true, renderCell: (row) => formatDate(row.endDate) },
    { field: 'totalTicketLimit', headerName: 'Ticket Limit', sortable: true, renderCell: (row) => row.totalTicketLimit === null ? 'Unlimited' : String(row.totalTicketLimit) },
    { field: 'maxTicketsPerUser', headerName: 'Per User', sortable: true },
    { field: 'createdAt', headerName: 'Created', sortable: true, renderCell: (row) => formatDate(row.createdAt) },
    {
      field: 'actions',
      headerName: 'Actions',
      renderCell: (row) => (
        <Box sx={{ display: 'flex', gap: 0.5 }}>
          <Tooltip title="View">
            <IconButton size="small" onClick={(e) => { e.stopPropagation(); navigate(RAFFLE_PATHS.detail(row.id)); }}>
              <VisibilityIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Edit">
            <IconButton size="small" onClick={(e) => { e.stopPropagation(); navigate(RAFFLE_PATHS.edit(row.id)); }}>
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
        title="Raffles"
        subtitle={`${data?.totalCount ?? 0} total`}
        actions={
          <Button variant="contained" startIcon={<AddIcon />} onClick={() => navigate(RAFFLE_PATHS.create)}>
            Create Raffle
          </Button>
        }
      />

      <Box sx={{ display: 'flex', gap: 2, mb: 2, flexWrap: 'wrap', alignItems: 'center' }}>
        <FormControl size="small" sx={{ minWidth: 160 }}>
          <InputLabel>Status</InputLabel>
          <Select value={statusFilter} label="Status" onChange={(e) => { setStatusFilter(e.target.value); setPage(0); }}>
            <MenuItem value="">All</MenuItem>
            <MenuItem value="draft">Draft</MenuItem>
            <MenuItem value="active">Active</MenuItem>
            <MenuItem value="drawn">Drawn</MenuItem>
            <MenuItem value="cancelled">Cancelled</MenuItem>
          </Select>
        </FormControl>
        <TextField
          label="Draw Date From"
          type="date"
          size="small"
          value={drawDateFrom}
          onChange={(e) => { setDrawDateFrom(e.target.value); setPage(0); }}
          InputLabelProps={{ shrink: true }}
          sx={{ minWidth: 180 }}
        />
        <TextField
          label="Draw Date To"
          type="date"
          size="small"
          value={drawDateTo}
          onChange={(e) => { setDrawDateTo(e.target.value); setPage(0); }}
          InputLabelProps={{ shrink: true }}
          sx={{ minWidth: 180 }}
        />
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
        emptyMessage="No raffles found"
        onRowClick={(row) => navigate(RAFFLE_PATHS.detail(row.id))}
      />

      <ConfirmDialog
        open={!!deleteId}
        title="Delete Raffle"
        message="Are you sure you want to delete this raffle?"
        onConfirm={() => { if (deleteId) deleteRaffle(deleteId); setDeleteId(null); }}
        onCancel={() => setDeleteId(null)}
      />
    </Box>
  );
}
