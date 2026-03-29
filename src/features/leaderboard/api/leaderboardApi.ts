import { apiClient } from '@/shared/api/apiClient';
import { API_ENDPOINTS } from '@/shared/api/endpoints';
import type { PaginatedResponse, ListParams } from '@/shared/api/types';
import type { Leaderboard } from '../model/types';
import type { LeaderboardFormValues } from '../model/schemas';

export interface LeaderboardListParams extends ListParams {
  status?: string;
}

export const leaderboardApi = {
  getAll: async (params: LeaderboardListParams): Promise<PaginatedResponse<Leaderboard>> => {
    const response = await apiClient.get<Leaderboard[]>(API_ENDPOINTS.leaderboards, {
      params: {
        _page: (params.page ?? 0) + 1,
        _limit: params.pageSize ?? 10,
        _sort: params.sortField,
        _order: params.sortDirection,
        status: params.status || undefined,
      },
    });
    const totalCount = Number(response.headers['x-total-count'] ?? 0);
    return { data: response.data, totalCount };
  },

  getById: async (id: string): Promise<Leaderboard> => {
    const response = await apiClient.get<Leaderboard>(`${API_ENDPOINTS.leaderboards}/${id}`);
    return response.data;
  },

  create: async (data: LeaderboardFormValues): Promise<Leaderboard> => {
    const now = new Date().toISOString();
    const payload = {
      ...data,
      prizes: data.prizes.map((p, i) => ({
        ...p,
        id: p.id || `lbp-${Date.now()}-${i}`,
      })),
      createdAt: now,
      updatedAt: now,
    };
    const response = await apiClient.post<Leaderboard>(API_ENDPOINTS.leaderboards, payload);
    return response.data;
  },

  update: async (id: string, data: LeaderboardFormValues): Promise<Leaderboard> => {
    const payload = {
      ...data,
      prizes: data.prizes.map((p, i) => ({
        ...p,
        id: p.id || `lbp-${Date.now()}-${i}`,
      })),
      updatedAt: new Date().toISOString(),
    };
    const response = await apiClient.patch<Leaderboard>(`${API_ENDPOINTS.leaderboards}/${id}`, payload);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`${API_ENDPOINTS.leaderboards}/${id}`);
  },

  bulkDelete: async (ids: string[]): Promise<void> => {
    await Promise.all(ids.map((id) => leaderboardApi.delete(id)));
  },

  bulkUpdateStatus: async (ids: string[], status: 'draft' | 'active' | 'completed'): Promise<void> => {
    await Promise.all(
      ids.map((id) =>
        apiClient.patch(`${API_ENDPOINTS.leaderboards}/${id}`, { status, updatedAt: new Date().toISOString() })
      )
    );
  },
};
