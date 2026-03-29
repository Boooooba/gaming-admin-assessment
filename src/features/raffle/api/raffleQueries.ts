import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { createQueryKeys } from '@/shared/lib/queryKeys';
import { useNotification } from '@/shared/lib/notifications';
import { raffleApi, type RaffleListParams } from './raffleApi';
import type { RaffleFormValues } from '../model/schemas';

export const raffleKeys = createQueryKeys('raffles');

export function useRaffles(params: RaffleListParams) {
  return useQuery({
    queryKey: raffleKeys.list(params as Record<string, unknown>),
    queryFn: () => raffleApi.getAll(params),
  });
}

export function useRaffle(id: string) {
  return useQuery({
    queryKey: raffleKeys.detail(id),
    queryFn: () => raffleApi.getById(id),
    enabled: !!id,
  });
}

export function useCreateRaffle() {
  const queryClient = useQueryClient();
  const { notify } = useNotification();
  return useMutation({
    mutationFn: (data: RaffleFormValues) => raffleApi.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: raffleKeys.lists() });
      notify('Raffle created successfully', 'success');
    },
    onError: () => notify('Failed to create raffle', 'error'),
  });
}

export function useUpdateRaffle(id: string) {
  const queryClient = useQueryClient();
  const { notify } = useNotification();
  return useMutation({
    mutationFn: (data: RaffleFormValues) => raffleApi.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: raffleKeys.lists() });
      queryClient.invalidateQueries({ queryKey: raffleKeys.detail(id) });
      notify('Raffle updated successfully', 'success');
    },
    onError: () => notify('Failed to update raffle', 'error'),
  });
}

export function useDeleteRaffle() {
  const queryClient = useQueryClient();
  const { notify } = useNotification();
  return useMutation({
    mutationFn: (id: string) => raffleApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: raffleKeys.lists() });
      notify('Raffle deleted', 'success');
    },
    onError: () => notify('Failed to delete raffle', 'error'),
  });
}

export function useBulkDeleteRaffles() {
  const queryClient = useQueryClient();
  const { notify } = useNotification();
  return useMutation({
    mutationFn: (ids: string[]) => raffleApi.bulkDelete(ids),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: raffleKeys.lists() });
      notify('Raffles deleted', 'success');
    },
    onError: () => notify('Failed to delete raffles', 'error'),
  });
}
