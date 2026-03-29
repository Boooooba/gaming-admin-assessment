import {
  Box,
  Card,
  CardContent,
  CardMedia,
  Chip,
  Divider,
  Grid,
  Paper,
  Typography,
} from '@mui/material';
import type { Raffle } from '../../model/types';
import { DetailField } from '@/shared/ui/components/DetailField';
import { RaffleStatusChip } from './RaffleStatusChip';
import { formatDate, formatNumber } from '@/shared/lib/formatters';

interface Props {
  raffle: Raffle;
}

const PRIZE_TYPE_LABEL: Record<string, string> = {
  coins: 'Coins',
  freeSpin: 'Free Spins',
  bonus: 'Bonus',
};

export function RaffleDetail({ raffle }: Props) {
  return (
    <Box>
      <Paper sx={{ p: 3, mb: 3 }}>
        <Grid container spacing={3}>
          <Grid item xs={12} sm={8}>
            <DetailField label="Name" value={raffle.name} />
          </Grid>
          <Grid item xs={12} sm={4}>
            <DetailField label="Status" value={<RaffleStatusChip status={raffle.status} />} />
          </Grid>
          <Grid item xs={12}>
            <DetailField label="Description" value={raffle.description || '—'} />
          </Grid>
          <Grid item xs={12} sm={4}>
            <DetailField label="Start Date" value={formatDate(raffle.startDate)} />
          </Grid>
          <Grid item xs={12} sm={4}>
            <DetailField label="End Date" value={formatDate(raffle.endDate)} />
          </Grid>
          <Grid item xs={12} sm={4}>
            <DetailField label="Draw Date" value={formatDate(raffle.drawDate)} />
          </Grid>
          <Grid item xs={6} sm={3}>
            <DetailField label="Ticket Price" value={`${formatNumber(raffle.ticketPrice)} coins`} />
          </Grid>
          <Grid item xs={6} sm={3}>
            <DetailField label="Max Tickets/User" value={raffle.maxTicketsPerUser} />
          </Grid>
          <Grid item xs={6} sm={3}>
            <DetailField
              label="Total Ticket Limit"
              value={raffle.totalTicketLimit === null ? 'Unlimited' : formatNumber(raffle.totalTicketLimit)}
            />
          </Grid>
        </Grid>
      </Paper>

      <Paper sx={{ p: 3 }}>
        <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 2 }}>
          Prize Gallery ({raffle.prizes.length})
        </Typography>
        <Divider sx={{ mb: 2 }} />
        {raffle.prizes.length === 0 ? (
          <Typography variant="body2" color="text.secondary">No prizes configured</Typography>
        ) : (
          <Grid container spacing={2}>
            {raffle.prizes.map((prize) => (
              <Grid item xs={12} sm={6} md={4} key={prize.id}>
                <Card variant="outlined">
                  {prize.imageUrl && (
                    <CardMedia component="img" height="120" image={prize.imageUrl} alt={prize.name} />
                  )}
                  <CardContent sx={{ py: 1.5 }}>
                    <Typography variant="subtitle2" fontWeight={700}>{prize.name}</Typography>
                    <Box sx={{ display: 'flex', gap: 1, mt: 1, flexWrap: 'wrap' }}>
                      <Chip label={PRIZE_TYPE_LABEL[prize.type] ?? prize.type} size="small" variant="outlined" />
                      <Chip label={`x${prize.quantity}`} size="small" color="primary" variant="outlined" />
                      <Chip label={`${formatNumber(prize.amount)} ${prize.type === 'freeSpin' ? 'spins' : ''}`} size="small" />
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}
      </Paper>
    </Box>
  );
}
