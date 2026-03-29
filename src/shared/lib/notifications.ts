import { useSnackbar } from 'notistack';

export function useNotification() {
  const { enqueueSnackbar } = useSnackbar();

  const notify = (
    message: string,
    variant: 'success' | 'error' | 'warning' | 'info' = 'info'
  ) => {
    enqueueSnackbar(message, { variant, autoHideDuration: 4000 });
  };

  return { notify };
}
