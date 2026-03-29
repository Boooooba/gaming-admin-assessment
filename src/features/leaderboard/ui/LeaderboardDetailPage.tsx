import { useNavigate, useParams } from 'react-router-dom';
import { Alert, Box, Button } from '@mui/material';
import { Edit as EditIcon, ArrowBack as ArrowBackIcon } from '@mui/icons-material';
import { PageHeader } from '@/shared/ui/components/PageHeader';
import { LoadingSkeleton } from '@/shared/ui/components/LoadingSkeleton';
import { LeaderboardDetail } from './components/LeaderboardDetail';
import { useLeaderboard } from '../api/leaderboardQueries';
import { LEADERBOARD_PATHS } from '../model/constants';

export default function LeaderboardDetailPage() {
  const { id = '' } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: leaderboard, isLoading, isError } = useLeaderboard(id);

  if (isLoading) return <LoadingSkeleton variant="detail" rows={8} />;
  if (isError || !leaderboard) return <Alert severity="error">Leaderboard not found</Alert>;

  return (
    <Box>
      <PageHeader
        title={leaderboard.title}
        actions={
          <>
            <Button
              startIcon={<ArrowBackIcon />}
              onClick={() => navigate(LEADERBOARD_PATHS.list)}
              variant="outlined"
            >
              Back to List
            </Button>
            <Button
              startIcon={<EditIcon />}
              variant="contained"
              onClick={() => navigate(LEADERBOARD_PATHS.edit(id))}
            >
              Edit
            </Button>
          </>
        }
      />
      <LeaderboardDetail leaderboard={leaderboard} />
    </Box>
  );
}
