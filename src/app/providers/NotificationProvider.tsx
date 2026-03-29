import { SnackbarProvider } from 'notistack';
import type { ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

export function NotificationProvider({ children }: Props) {
  return (
    <SnackbarProvider
      maxSnack={4}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
    >
      {children}
    </SnackbarProvider>
  );
}
