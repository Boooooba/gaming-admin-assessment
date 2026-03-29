import { Box, Skeleton } from '@mui/material';

interface Props {
  variant?: 'table' | 'form' | 'detail' | 'page';
  rows?: number;
}

export function LoadingSkeleton({ variant = 'table', rows = 5 }: Props) {
  if (variant === 'table') {
    return (
      <Box sx={{ p: 2 }}>
        <Skeleton variant="rectangular" height={48} sx={{ mb: 1 }} />
        {Array.from({ length: rows }).map((_, i) => (
          <Skeleton key={i} variant="rectangular" height={52} sx={{ mb: 0.5 }} />
        ))}
      </Box>
    );
  }

  if (variant === 'form') {
    return (
      <Box sx={{ p: 3, display: 'flex', flexDirection: 'column', gap: 2 }}>
        {Array.from({ length: rows }).map((_, i) => (
          <Skeleton key={i} variant="rectangular" height={56} />
        ))}
      </Box>
    );
  }

  if (variant === 'detail') {
    return (
      <Box sx={{ p: 3, display: 'flex', flexDirection: 'column', gap: 2 }}>
        {Array.from({ length: rows }).map((_, i) => (
          <Box key={i}>
            <Skeleton variant="text" width="30%" height={20} />
            <Skeleton variant="text" width="60%" height={28} />
          </Box>
        ))}
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      <Skeleton variant="rectangular" height={64} sx={{ mb: 2 }} />
      <Skeleton variant="rectangular" height={400} />
    </Box>
  );
}
