import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { createQueryKeys } from '@/shared/lib/queryKeys';
import { useNotification } from '@/shared/lib/notifications';
import { wheelApi, type WheelListParams } from './wheelApi';
import type { WheelFormValues } from '../model/schemas';

export const wheelKeys = createQueryKeys('wheels');

export function useWheels(params: WheelListParams) {
  return useQuery({
    queryKey: wheelKeys.list(params as Record<string, unknown>),
    queryFn: () => wheelApi.getAll(params),
  });
}

export function useWheel(id: string) {
  return useQuery({
    queryKey: wheelKeys.detail(id),
    queryFn: () => wheelApi.getById(id),
    enabled: !!id,
  });
}

export function useCreateWheel() {
  const queryClient = useQueryClient();
  const { notify } = useNotification();
  return useMutation({
    mutationFn: (data: WheelFormValues) => wheelApi.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: wheelKeys.lists() });
      notify('Wheel created successfully', 'success');
    },
    onError: () => notify('Failed to create wheel', 'error'),
  });
}

export function useUpdateWheel(id: string) {
  const queryClient = useQueryClient();
  const { notify } = useNotification();
  return useMutation({
    mutationFn: (data: WheelFormValues) => wheelApi.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: wheelKeys.lists() });
      queryClient.invalidateQueries({ queryKey: wheelKeys.detail(id) });
      notify('Wheel updated successfully', 'success');
    },
    onError: () => notify('Failed to update wheel', 'error'),
  });
}

export function useDeleteWheel() {
  const queryClient = useQueryClient();
  const { notify } = useNotification();
  return useMutation({
    mutationFn: (id: string) => wheelApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: wheelKeys.lists() });
      notify('Wheel deleted', 'success');
    },
    onError: () => notify('Failed to delete wheel', 'error'),
  });
}

export function useBulkDeleteWheels() {
  const queryClient = useQueryClient();
  const { notify } = useNotification();
  return useMutation({
    mutationFn: (ids: string[]) => wheelApi.bulkDelete(ids),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: wheelKeys.lists() });
      notify('Wheels deleted', 'success');
    },
    onError: () => notify('Failed to delete wheels', 'error'),
  });
}
