import { Box, Button, Typography } from '@mui/material';
import { Inbox as InboxIcon } from '@mui/icons-material';

interface Props {
  message?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({
  message = 'No items found',
  actionLabel,
  onAction,
}: Props) {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        py: 8,
        gap: 2,
        color: 'text.secondary',
      }}
    >
      <InboxIcon sx={{ fontSize: 64, opacity: 0.4 }} />
      <Typography variant="body1">{message}</Typography>
      {actionLabel && onAction && (
        <Button variant="outlined" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </Box>
  );
}
