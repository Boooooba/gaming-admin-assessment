import {
  Box,
  Button,
  Checkbox,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TableSortLabel,
  Toolbar,
  Tooltip,
  Typography,
} from '@mui/material';
import type { ColumnDef, BulkAction } from './types';
import { LoadingSkeleton } from '../LoadingSkeleton';
import { EmptyState } from '../EmptyState';

interface DataTableProps<T extends { id: string }> {
  columns: ColumnDef<T>[];
  data: T[];
  totalCount: number;
  page: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange?: (size: number) => void;
  onSortChange?: (field: string, direction: 'asc' | 'desc') => void;
  sortField?: string;
  sortDirection?: 'asc' | 'desc';
  loading?: boolean;
  selectedIds?: string[];
  onSelectionChange?: (ids: string[]) => void;
  bulkActions?: BulkAction[];
  emptyMessage?: string;
  onRowClick?: (row: T) => void;
}

export function DataTable<T extends { id: string }>({
  columns,
  data,
  totalCount,
  page,
  pageSize,
  onPageChange,
  onPageSizeChange,
  onSortChange,
  sortField,
  sortDirection = 'asc',
  loading = false,
  selectedIds = [],
  onSelectionChange,
  bulkActions = [],
  emptyMessage,
  onRowClick,
}: DataTableProps<T>) {
  const selectable = !!onSelectionChange;
  const allSelected = data.length > 0 && selectedIds.length === data.length;
  const someSelected = selectedIds.length > 0 && selectedIds.length < data.length;

  function toggleAll() {
    if (!onSelectionChange) return;
    onSelectionChange(allSelected ? [] : data.map((r) => r.id));
  }

  function toggleRow(id: string) {
    if (!onSelectionChange) return;
    onSelectionChange(
      selectedIds.includes(id)
        ? selectedIds.filter((s) => s !== id)
        : [...selectedIds, id]
    );
  }

  function handleSort(field: string) {
    if (!onSortChange) return;
    const newDir =
      sortField === field && sortDirection === 'asc' ? 'desc' : 'asc';
    onSortChange(field, newDir);
  }

  if (loading) return <LoadingSkeleton variant="table" />;

  return (
    <Paper sx={{ width: '100%', overflow: 'hidden' }}>
      {selectable && selectedIds.length > 0 && (
        <Toolbar
          sx={{
            pl: 2,
            pr: 1,
            bgcolor: 'primary.light',
            color: 'primary.contrastText',
            display: 'flex',
            gap: 1,
          }}
        >
          <Typography sx={{ flex: '1 1 100%' }} variant="subtitle1">
            {selectedIds.length} selected
          </Typography>
          {bulkActions.map((action) => (
            <Tooltip key={action.label} title={action.label}>
              <Button
                size="small"
                variant="contained"
                color={action.color ?? 'primary'}
                onClick={() => action.onClick(selectedIds)}
              >
                {action.label}
              </Button>
            </Tooltip>
          ))}
        </Toolbar>
      )}
      <TableContainer>
        <Table size="medium" stickyHeader>
          <TableHead>
            <TableRow>
              {selectable && (
                <TableCell padding="checkbox">
                  <Checkbox
                    indeterminate={someSelected}
                    checked={allSelected}
                    onChange={toggleAll}
                  />
                </TableCell>
              )}
              {columns.map((col) => (
                <TableCell
                  key={String(col.field)}
                  sx={{ width: col.width, whiteSpace: 'nowrap' }}
                >
                  {col.sortable && onSortChange ? (
                    <TableSortLabel
                      active={sortField === col.field}
                      direction={sortField === col.field ? sortDirection : 'asc'}
                      onClick={() => handleSort(String(col.field))}
                    >
                      {col.headerName}
                    </TableSortLabel>
                  ) : (
                    col.headerName
                  )}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {data.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={columns.length + (selectable ? 1 : 0)}
                  sx={{ border: 0 }}
                >
                  <EmptyState message={emptyMessage} />
                </TableCell>
              </TableRow>
            ) : (
              data.map((row) => (
                <TableRow
                  key={row.id}
                  hover
                  selected={selectedIds.includes(row.id)}
                  onClick={onRowClick ? () => onRowClick(row) : undefined}
                  sx={{ cursor: onRowClick ? 'pointer' : 'default' }}
                >
                  {selectable && (
                    <TableCell
                      padding="checkbox"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleRow(row.id);
                      }}
                    >
                      <Checkbox checked={selectedIds.includes(row.id)} />
                    </TableCell>
                  )}
                  {columns.map((col) => (
                    <TableCell key={String(col.field)}>
                      {col.renderCell
                        ? col.renderCell(row)
                        : String(
                            (row as Record<string, unknown>)[
                              String(col.field)
                            ] ?? ''
                          )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
      <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
        <TablePagination
          component="div"
          count={totalCount}
          page={page}
          rowsPerPage={pageSize}
          onPageChange={(_, p) => onPageChange(p)}
          onRowsPerPageChange={
            onPageSizeChange
              ? (e) => onPageSizeChange(Number(e.target.value))
              : undefined
          }
          rowsPerPageOptions={[5, 10, 25, 50]}
        />
      </Box>
    </Paper>
  );
}
