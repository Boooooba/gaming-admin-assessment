import { useNavigate, useParams } from 'react-router-dom';
import { Alert } from '@mui/material';
import { PageHeader } from '@/shared/ui/components/PageHeader';
import { LoadingSkeleton } from '@/shared/ui/components/LoadingSkeleton';
import { LeaderboardForm } from './components/LeaderboardForm';
import { useLeaderboard, useUpdateLeaderboard } from '../api/leaderboardQueries';
import { LEADERBOARD_PATHS } from '../model/constants';
import type { LeaderboardFormValues } from '../model/schemas';

export default function LeaderboardEditPage() {
  const { id = '' } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: leaderboard, isLoading, isError } = useLeaderboard(id);
  const { mutateAsync, isPending } = useUpdateLeaderboard(id);

  async function handleSubmit(values: LeaderboardFormValues) {
    await mutateAsync(values);
    navigate(LEADERBOARD_PATHS.detail(id));
  }

  if (isLoading) return <LoadingSkeleton variant="form" rows={8} />;
  if (isError || !leaderboard) return <Alert severity="error">Leaderboard not found</Alert>;

  const defaultValues: LeaderboardFormValues = {
    title: leaderboard.title,
    description: leaderboard.description ?? '',
    startDate: leaderboard.startDate,
    endDate: leaderboard.endDate,
    status: leaderboard.status,
    scoringType: leaderboard.scoringType,
    prizes: leaderboard.prizes,
    maxParticipants: leaderboard.maxParticipants,
  };

  return (
    <>
      <PageHeader title={`Edit: ${leaderboard.title}`} />
      <LeaderboardForm
        defaultValues={defaultValues}
        existing={leaderboard}
        onSubmit={handleSubmit}
        isSubmitting={isPending}
        submitLabel="Save Changes"
      />
    </>
  );
}
