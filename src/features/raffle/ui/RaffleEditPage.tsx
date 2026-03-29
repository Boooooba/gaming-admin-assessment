import { useNavigate, useParams } from 'react-router-dom';
import { Alert } from '@mui/material';
import { PageHeader } from '@/shared/ui/components/PageHeader';
import { LoadingSkeleton } from '@/shared/ui/components/LoadingSkeleton';
import { RaffleForm } from './components/RaffleForm';
import { useRaffle, useUpdateRaffle } from '../api/raffleQueries';
import { RAFFLE_PATHS } from '../model/constants';
import type { RaffleFormValues } from '../model/schemas';

export default function RaffleEditPage() {
  const { id = '' } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: raffle, isLoading, isError } = useRaffle(id);
  const { mutateAsync, isPending } = useUpdateRaffle(id);

  async function handleSubmit(values: RaffleFormValues) {
    await mutateAsync(values);
    navigate(RAFFLE_PATHS.detail(id));
  }

  if (isLoading) return <LoadingSkeleton variant="form" rows={8} />;
  if (isError || !raffle) return <Alert severity="error">Raffle not found</Alert>;

  const defaultValues: RaffleFormValues = {
    name: raffle.name,
    description: raffle.description ?? '',
    startDate: raffle.startDate,
    endDate: raffle.endDate,
    drawDate: raffle.drawDate,
    status: raffle.status,
    ticketPrice: raffle.ticketPrice,
    maxTicketsPerUser: raffle.maxTicketsPerUser,
    prizes: raffle.prizes,
    totalTicketLimit: raffle.totalTicketLimit,
    isUnlimited: raffle.totalTicketLimit === null,
  };

  return (
    <>
      <PageHeader title={`Edit: ${raffle.name}`} />
      <RaffleForm
        defaultValues={defaultValues}
        existing={raffle}
        onSubmit={handleSubmit}
        isSubmitting={isPending}
        submitLabel="Save Changes"
      />
    </>
  );
}
