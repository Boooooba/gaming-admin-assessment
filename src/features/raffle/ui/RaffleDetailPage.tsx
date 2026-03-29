import { useNavigate, useParams } from 'react-router-dom';
import { Alert, Box, Button } from '@mui/material';
import { Edit as EditIcon, ArrowBack as ArrowBackIcon } from '@mui/icons-material';
import { PageHeader } from '@/shared/ui/components/PageHeader';
import { LoadingSkeleton } from '@/shared/ui/components/LoadingSkeleton';
import { RaffleDetail } from './components/RaffleDetail';
import { useRaffle } from '../api/raffleQueries';
import { RAFFLE_PATHS } from '../model/constants';

export default function RaffleDetailPage() {
  const { id = '' } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: raffle, isLoading, isError } = useRaffle(id);

  if (isLoading) return <LoadingSkeleton variant="detail" rows={8} />;
  if (isError || !raffle) return <Alert severity="error">Raffle not found</Alert>;

  return (
    <Box>
      <PageHeader
        title={raffle.name}
        actions={
          <>
            <Button startIcon={<ArrowBackIcon />} onClick={() => navigate(RAFFLE_PATHS.list)} variant="outlined">
              Back to List
            </Button>
            <Button startIcon={<EditIcon />} variant="contained" onClick={() => navigate(RAFFLE_PATHS.edit(id))}>
              Edit
            </Button>
          </>
        }
      />
      <RaffleDetail raffle={raffle} />
    </Box>
  );
}
