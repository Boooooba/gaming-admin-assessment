import { Box, Chip, Divider, Grid, Paper, Table, TableBody, TableCell, TableHead, TableRow, Typography } from '@mui/material';
import type { Wheel } from '../../model/types';
import { DetailField } from '@/shared/ui/components/DetailField';
import { WheelStatusChip } from './WheelStatusChip';
import { WheelPreview } from './WheelPreview';
import { formatDate, formatNumber } from '@/shared/lib/formatters';

interface Props {
  wheel: Wheel;
}

const PRIZE_TYPE_LABEL: Record<string, string> = {
  coins: 'Coins',
  freeSpin: 'Free Spins',
  bonus: 'Bonus',
  nothing: 'No Prize',
};

export function WheelDetail({ wheel }: Props) {
  return (
    <Box>
      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 3, mb: 3 }}>
            <Grid container spacing={3}>
              <Grid item xs={12} sm={8}>
                <DetailField label="Name" value={wheel.name} />
              </Grid>
              <Grid item xs={12} sm={4}>
                <DetailField label="Status" value={<WheelStatusChip status={wheel.status} />} />
              </Grid>
              <Grid item xs={12}>
                <DetailField label="Description" value={wheel.description || '—'} />
              </Grid>
              <Grid item xs={6} sm={3}>
                <DetailField label="Max Spins/User" value={wheel.maxSpinsPerUser} />
              </Grid>
              <Grid item xs={6} sm={3}>
                <DetailField label="Spin Cost" value={`${formatNumber(wheel.spinCost)} coins`} />
              </Grid>
              <Grid item xs={6} sm={3}>
                <DetailField label="Background" value={
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Box sx={{ width: 20, height: 20, bgcolor: wheel.backgroundColor, border: '1px solid', borderColor: 'divider', borderRadius: 0.5 }} />
                    <Typography variant="body2">{wheel.backgroundColor}</Typography>
                  </Box>
                } />
              </Grid>
              <Grid item xs={6} sm={3}>
                <DetailField label="Border Color" value={
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Box sx={{ width: 20, height: 20, bgcolor: wheel.borderColor, border: '1px solid', borderColor: 'divider', borderRadius: 0.5 }} />
                    <Typography variant="body2">{wheel.borderColor}</Typography>
                  </Box>
                } />
              </Grid>
              <Grid item xs={6} sm={3}>
                <DetailField label="Created" value={formatDate(wheel.createdAt)} />
              </Grid>
              <Grid item xs={6} sm={3}>
                <DetailField label="Last Updated" value={formatDate(wheel.updatedAt)} />
              </Grid>
            </Grid>
          </Paper>

          <Paper sx={{ p: 3 }}>
            <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 2 }}>
              Segments ({wheel.segments.length})
            </Typography>
            <Divider sx={{ mb: 2 }} />
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell>Label</TableCell>
                  <TableCell>Color</TableCell>
                  <TableCell align="right">Weight</TableCell>
                  <TableCell>Prize Type</TableCell>
                  <TableCell align="right">Amount</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {wheel.segments.map((seg) => (
                  <TableRow key={seg.id}>
                    <TableCell>{seg.label}</TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Box sx={{ width: 16, height: 16, bgcolor: seg.color, borderRadius: 0.5, border: '1px solid', borderColor: 'divider' }} />
                        {seg.color}
                      </Box>
                    </TableCell>
                    <TableCell align="right">{seg.weight}%</TableCell>
                    <TableCell>
                      <Chip label={PRIZE_TYPE_LABEL[seg.prizeType] ?? seg.prizeType} size="small" variant="outlined" />
                    </TableCell>
                    <TableCell align="right">
                      {seg.prizeType === 'nothing' ? '—' : formatNumber(seg.prizeAmount)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, position: 'sticky', top: 80 }}>
            <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 2 }}>
              Wheel Visualization
            </Typography>
            <Box sx={{ display: 'flex', justifyContent: 'center' }}>
              <WheelPreview
                segments={wheel.segments}
                backgroundColor={wheel.backgroundColor}
                borderColor={wheel.borderColor}
                size={260}
              />
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}
