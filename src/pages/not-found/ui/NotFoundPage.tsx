import { Box, Button, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { GLOBAL_PATHS } from '@/shared/config/routes';

export function NotFoundPage() {
  const navigate = useNavigate();
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '60vh',
        gap: 2,
      }}
    >
      <Typography variant="h1" fontWeight={900} color="primary" sx={{ fontSize: '8rem', lineHeight: 1 }}>
        404
      </Typography>
      <Typography variant="h5">Page Not Found</Typography>
      <Typography variant="body1" color="text.secondary">
        The page you are looking for does not exist.
      </Typography>
      <Button variant="contained" onClick={() => navigate(GLOBAL_PATHS.home)}>
        Go to Dashboard
      </Button>
    </Box>
  );
}
