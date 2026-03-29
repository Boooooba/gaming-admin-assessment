import { useNavigate, useParams } from 'react-router-dom';
import { Alert, Box, Button } from '@mui/material';
import { Edit as EditIcon, ArrowBack as ArrowBackIcon } from '@mui/icons-material';
import { PageHeader } from '@/shared/ui/components/PageHeader';
import { LoadingSkeleton } from '@/shared/ui/components/LoadingSkeleton';
import { WheelDetail } from './components/WheelDetail';
import { useWheel } from '../api/wheelQueries';
import { WHEEL_PATHS } from '../model/constants';

export default function WheelDetailPage() {
  const { id = '' } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: wheel, isLoading, isError } = useWheel(id);

  if (isLoading) return <LoadingSkeleton variant="detail" rows={8} />;
  if (isError || !wheel) return <Alert severity="error">Wheel not found</Alert>;

  return (
    <Box>
      <PageHeader
        title={wheel.name}
        actions={
          <>
            <Button startIcon={<ArrowBackIcon />} onClick={() => navigate(WHEEL_PATHS.list)} variant="outlined">
              Back to List
            </Button>
            <Button startIcon={<EditIcon />} variant="contained" onClick={() => navigate(WHEEL_PATHS.edit(id))}>
              Edit
            </Button>
          </>
        }
      />
      <WheelDetail wheel={wheel} />
    </Box>
  );
}
