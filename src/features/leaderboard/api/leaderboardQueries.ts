import {
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import { createQueryKeys } from '@/shared/lib/queryKeys';
import { useNotification } from '@/shared/lib/notifications';
import { leaderboardApi, type LeaderboardListParams } from './leaderboardApi';
import type { LeaderboardFormValues } from '../model/schemas';

export const leaderboardKeys = createQueryKeys('leaderboards');

export function useLeaderboards(params: LeaderboardListParams) {
  return useQuery({
    queryKey: leaderboardKeys.list(params as Record<string, unknown>),
    queryFn: () => leaderboardApi.getAll(params),
  });
}

export function useLeaderboard(id: string) {
  return useQuery({
    queryKey: leaderboardKeys.detail(id),
    queryFn: () => leaderboardApi.getById(id),
    enabled: !!id,
  });
}

export function useCreateLeaderboard() {
  const queryClient = useQueryClient();
  const { notify } = useNotification();
  return useMutation({
    mutationFn: (data: LeaderboardFormValues) => leaderboardApi.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: leaderboardKeys.lists() });
      notify('Leaderboard created successfully', 'success');
    },
    onError: () => notify('Failed to create leaderboard', 'error'),
  });
}

export function useUpdateLeaderboard(id: string) {
  const queryClient = useQueryClient();
  const { notify } = useNotification();
  return useMutation({
    mutationFn: (data: LeaderboardFormValues) => leaderboardApi.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: leaderboardKeys.lists() });
      queryClient.invalidateQueries({ queryKey: leaderboardKeys.detail(id) });
      notify('Leaderboard updated successfully', 'success');
    },
    onError: () => notify('Failed to update leaderboard', 'error'),
  });
}

export function useDeleteLeaderboard() {
  const queryClient = useQueryClient();
  const { notify } = useNotification();
  return useMutation({
    mutationFn: (id: string) => leaderboardApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: leaderboardKeys.lists() });
      notify('Leaderboard deleted', 'success');
    },
    onError: () => notify('Failed to delete leaderboard', 'error'),
  });
}

export function useBulkDeleteLeaderboards() {
  const queryClient = useQueryClient();
  const { notify } = useNotification();
  return useMutation({
    mutationFn: (ids: string[]) => leaderboardApi.bulkDelete(ids),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: leaderboardKeys.lists() });
      notify('Leaderboards deleted', 'success');
    },
    onError: () => notify('Failed to delete leaderboards', 'error'),
  });
}

export function useBulkUpdateLeaderboardStatus() {
  const queryClient = useQueryClient();
  const { notify } = useNotification();
  return useMutation({
    mutationFn: ({ ids, status }: { ids: string[]; status: 'draft' | 'active' | 'completed' }) =>
      leaderboardApi.bulkUpdateStatus(ids, status),
    onSuccess: (_data, { status }) => {
      queryClient.invalidateQueries({ queryKey: leaderboardKeys.lists() });
      notify(`Leaderboards set to ${status}`, 'success');
    },
    onError: () => notify('Failed to update status', 'error'),
  });
}
