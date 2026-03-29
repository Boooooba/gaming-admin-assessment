import { Box, Chip, Divider, Grid, Paper, Table, TableBody, TableCell, TableHead, TableRow, Typography } from '@mui/material';
import type { Leaderboard } from '../../model/types';
import { DetailField } from '@/shared/ui/components/DetailField';
import { LeaderboardStatusChip } from './LeaderboardStatusChip';
import { formatDate, formatNumber } from '@/shared/lib/formatters';
import { SCORING_LABEL } from '../../model/constants';

interface Props {
  leaderboard: Leaderboard;
}

const PRIZE_TYPE_LABEL: Record<string, string> = {
  coins: 'Coins',
  freeSpin: 'Free Spins',
  bonus: 'Bonus',
};

export function LeaderboardDetail({ leaderboard }: Props) {
  return (
    <Box>
      <Paper sx={{ p: 3, mb: 3 }}>
        <Grid container spacing={3}>
          <Grid item xs={12} sm={8}>
            <DetailField label="Title" value={leaderboard.title} />
          </Grid>
          <Grid item xs={12} sm={4}>
            <DetailField label="Status" value={<LeaderboardStatusChip status={leaderboard.status} />} />
          </Grid>
          <Grid item xs={12}>
            <DetailField
              label="ID"
              value={
                <span style={{ fontFamily: 'monospace', fontSize: '0.85rem' }}>
                  {leaderboard.id}
                </span>
              }
            />
          </Grid>
          <Grid item xs={12}>
            <DetailField label="Description" value={leaderboard.description || '—'} />
          </Grid>
          <Grid item xs={12} sm={6}>
            <DetailField label="Start Date" value={formatDate(leaderboard.startDate)} />
          </Grid>
          <Grid item xs={12} sm={6}>
            <DetailField label="End Date" value={formatDate(leaderboard.endDate)} />
          </Grid>
          <Grid item xs={12} sm={6}>
            <DetailField label="Scoring Type" value={
              <Chip label={SCORING_LABEL[leaderboard.scoringType]} size="small" variant="outlined" />
            } />
          </Grid>
          <Grid item xs={12} sm={6}>
            <DetailField label="Max Participants" value={formatNumber(leaderboard.maxParticipants)} />
          </Grid>
          <Grid item xs={12} sm={6}>
            <DetailField label="Created" value={formatDate(leaderboard.createdAt)} />
          </Grid>
          <Grid item xs={12} sm={6}>
            <DetailField label="Last Updated" value={formatDate(leaderboard.updatedAt)} />
          </Grid>
        </Grid>
      </Paper>

      <Paper sx={{ p: 3 }}>
        <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 2 }}>
          Prizes ({leaderboard.prizes.length})
        </Typography>
        <Divider sx={{ mb: 2 }} />
        {leaderboard.prizes.length === 0 ? (
          <Typography variant="body2" color="text.secondary">No prizes configured</Typography>
        ) : (
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Rank</TableCell>
                <TableCell>Name</TableCell>
                <TableCell>Type</TableCell>
                <TableCell align="right">Amount</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {[...leaderboard.prizes]
                .sort((a, b) => a.rank - b.rank)
                .map((prize) => (
                  <TableRow key={prize.id}>
                    <TableCell>#{prize.rank}</TableCell>
                    <TableCell>{prize.name}</TableCell>
                    <TableCell>
                      <Chip label={PRIZE_TYPE_LABEL[prize.type] ?? prize.type} size="small" variant="outlined" />
                    </TableCell>
                    <TableCell align="right">{formatNumber(prize.amount)}</TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>
        )}
      </Paper>
    </Box>
  );
}
