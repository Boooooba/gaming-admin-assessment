import { useNavigate } from 'react-router-dom';
import { PageHeader } from '@/shared/ui/components/PageHeader';
import { WheelForm } from './components/WheelForm';
import { useCreateWheel } from '../api/wheelQueries';
import { WHEEL_PATHS } from '../model/constants';
import type { WheelFormValues } from '../model/schemas';

export default function WheelCreatePage() {
  const navigate = useNavigate();
  const { mutateAsync, isPending } = useCreateWheel();

  async function handleSubmit(values: WheelFormValues) {
    const result = await mutateAsync(values);
    navigate(WHEEL_PATHS.detail(result.id));
  }

  return (
    <>
      <PageHeader title="Create Wheel" />
      <WheelForm onSubmit={handleSubmit} isSubmitting={isPending} submitLabel="Create Wheel" />
    </>
  );
}
