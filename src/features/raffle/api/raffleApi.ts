import { apiClient } from '@/shared/api/apiClient';
import { API_ENDPOINTS } from '@/shared/api/endpoints';
import type { PaginatedResponse, ListParams } from '@/shared/api/types';
import type { Raffle } from '../model/types';
import type { RaffleFormValues } from '../model/schemas';

export interface RaffleListParams extends ListParams {
  status?: string;
  drawDate_gte?: string;
  drawDate_lte?: string;
}

export const raffleApi = {
  getAll: async (params: RaffleListParams): Promise<PaginatedResponse<Raffle>> => {
    const response = await apiClient.get<Raffle[]>(API_ENDPOINTS.raffles, {
      params: {
        _page: (params.page ?? 0) + 1,
        _limit: params.pageSize ?? 10,
        _sort: params.sortField,
        _order: params.sortDirection,
        status: params.status || undefined,
        drawDate_gte: params.drawDate_gte || undefined,
        drawDate_lte: params.drawDate_lte || undefined,
      },
    });
    const totalCount = Number(response.headers['x-total-count'] ?? 0);
    return { data: response.data, totalCount };
  },

  getById: async (id: string): Promise<Raffle> => {
    const response = await apiClient.get<Raffle>(`${API_ENDPOINTS.raffles}/${id}`);
    return response.data;
  },

  create: async (data: RaffleFormValues): Promise<Raffle> => {
    const now = new Date().toISOString();
    const { isUnlimited: _ignore, ...rest } = data;
    const payload = {
      ...rest,
      prizes: rest.prizes.map((p, i) => ({
        ...p,
        id: p.id || `rfp-${Date.now()}-${i}`,
      })),
      createdAt: now,
      updatedAt: now,
    };
    const response = await apiClient.post<Raffle>(API_ENDPOINTS.raffles, payload);
    return response.data;
  },

  update: async (id: string, data: RaffleFormValues): Promise<Raffle> => {
    const { isUnlimited: _ignore, ...rest } = data;
    const payload = {
      ...rest,
      prizes: rest.prizes.map((p, i) => ({
        ...p,
        id: p.id || `rfp-${Date.now()}-${i}`,
      })),
      updatedAt: new Date().toISOString(),
    };
    const response = await apiClient.patch<Raffle>(`${API_ENDPOINTS.raffles}/${id}`, payload);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`${API_ENDPOINTS.raffles}/${id}`);
  },

  bulkDelete: async (ids: string[]): Promise<void> => {
    await Promise.all(ids.map((id) => raffleApi.delete(id)));
  },
};
