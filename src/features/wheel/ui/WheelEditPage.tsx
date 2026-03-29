import { useNavigate, useParams } from 'react-router-dom';
import { Alert } from '@mui/material';
import { PageHeader } from '@/shared/ui/components/PageHeader';
import { LoadingSkeleton } from '@/shared/ui/components/LoadingSkeleton';
import { WheelForm } from './components/WheelForm';
import { useWheel, useUpdateWheel } from '../api/wheelQueries';
import { WHEEL_PATHS } from '../model/constants';
import type { WheelFormValues } from '../model/schemas';

export default function WheelEditPage() {
  const { id = '' } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: wheel, isLoading, isError } = useWheel(id);
  const { mutateAsync, isPending } = useUpdateWheel(id);

  async function handleSubmit(values: WheelFormValues) {
    await mutateAsync(values);
    navigate(WHEEL_PATHS.detail(id));
  }

  if (isLoading) return <LoadingSkeleton variant="form" rows={8} />;
  if (isError || !wheel) return <Alert severity="error">Wheel not found</Alert>;

  const defaultValues: WheelFormValues = {
    name: wheel.name,
    description: wheel.description ?? '',
    status: wheel.status,
    segments: wheel.segments,
    maxSpinsPerUser: wheel.maxSpinsPerUser,
    spinCost: wheel.spinCost,
    backgroundColor: wheel.backgroundColor,
    borderColor: wheel.borderColor,
  };

  return (
    <>
      <PageHeader title={`Edit: ${wheel.name}`} />
      <WheelForm
        defaultValues={defaultValues}
        onSubmit={handleSubmit}
        isSubmitting={isPending}
        submitLabel="Save Changes"
      />
    </>
  );
}
