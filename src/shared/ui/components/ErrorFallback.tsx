import { Box, Button, Typography } from '@mui/material';
import { ErrorOutline as ErrorOutlineIcon } from '@mui/icons-material';

interface Props {
  error: Error;
  onReset: () => void;
  context?: string;
}

export function ErrorFallback({ error, onReset, context }: Props) {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        p: 6,
        gap: 2,
        minHeight: 300,
      }}
    >
      <ErrorOutlineIcon sx={{ fontSize: 64, color: 'error.main' }} />
      <Typography variant="h6" color="error">
        {context ? `Something went wrong in ${context}` : 'Something went wrong'}
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 400, textAlign: 'center' }}>
        {error.message}
      </Typography>
      <Button variant="contained" onClick={onReset}>
        Try Again
      </Button>
    </Box>
  );
}
