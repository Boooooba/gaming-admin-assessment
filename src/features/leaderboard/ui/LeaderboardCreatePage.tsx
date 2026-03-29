import { useNavigate } from 'react-router-dom';
import { PageHeader } from '@/shared/ui/components/PageHeader';
import { LeaderboardForm } from './components/LeaderboardForm';
import { useCreateLeaderboard } from '../api/leaderboardQueries';
import { LEADERBOARD_PATHS } from '../model/constants';
import type { LeaderboardFormValues } from '../model/schemas';

export default function LeaderboardCreatePage() {
  const navigate = useNavigate();
  const { mutateAsync, isPending } = useCreateLeaderboard();

  async function handleSubmit(values: LeaderboardFormValues) {
    const result = await mutateAsync(values);
    navigate(LEADERBOARD_PATHS.detail(result.id));
  }

  return (
    <>
      <PageHeader title="Create Leaderboard" />
      <LeaderboardForm
        onSubmit={handleSubmit}
        isSubmitting={isPending}
        submitLabel="Create Leaderboard"
      />
    </>
  );
}
