import { useNavigate } from 'react-router-dom';
import { PageHeader } from '@/shared/ui/components/PageHeader';
import { RaffleForm } from './components/RaffleForm';
import { useCreateRaffle } from '../api/raffleQueries';
import { RAFFLE_PATHS } from '../model/constants';
import type { RaffleFormValues } from '../model/schemas';

export default function RaffleCreatePage() {
  const navigate = useNavigate();
  const { mutateAsync, isPending } = useCreateRaffle();

  async function handleSubmit(values: RaffleFormValues) {
    const result = await mutateAsync(values);
    navigate(RAFFLE_PATHS.detail(result.id));
  }

  return (
    <>
      <PageHeader title="Create Raffle" />
      <RaffleForm onSubmit={handleSubmit} isSubmitting={isPending} submitLabel="Create Raffle" />
    </>
  );
}
