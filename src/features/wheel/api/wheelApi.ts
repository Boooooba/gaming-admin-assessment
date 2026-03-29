import { apiClient } from '@/shared/api/apiClient';
import { API_ENDPOINTS } from '@/shared/api/endpoints';
import type { PaginatedResponse, ListParams } from '@/shared/api/types';
import type { Wheel } from '../model/types';
import type { WheelFormValues } from '../model/schemas';

export interface WheelListParams extends ListParams {
  status?: string;
}

export const wheelApi = {
  getAll: async (params: WheelListParams): Promise<PaginatedResponse<Wheel>> => {
    const response = await apiClient.get<Wheel[]>(API_ENDPOINTS.wheels, {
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

  getById: async (id: string): Promise<Wheel> => {
    const response = await apiClient.get<Wheel>(`${API_ENDPOINTS.wheels}/${id}`);
    return response.data;
  },

  create: async (data: WheelFormValues): Promise<Wheel> => {
    const now = new Date().toISOString();
    const payload = {
      ...data,
      segments: data.segments.map((s, i) => ({
        ...s,
        id: s.id || `ws-${Date.now()}-${i}`,
      })),
      createdAt: now,
      updatedAt: now,
    };
    const response = await apiClient.post<Wheel>(API_ENDPOINTS.wheels, payload);
    return response.data;
  },

  update: async (id: string, data: WheelFormValues): Promise<Wheel> => {
    const payload = {
      ...data,
      segments: data.segments.map((s, i) => ({
        ...s,
        id: s.id || `ws-${Date.now()}-${i}`,
      })),
      updatedAt: new Date().toISOString(),
    };
    const response = await apiClient.patch<Wheel>(`${API_ENDPOINTS.wheels}/${id}`, payload);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`${API_ENDPOINTS.wheels}/${id}`);
  },

  bulkDelete: async (ids: string[]): Promise<void> => {
    await Promise.all(ids.map((id) => wheelApi.delete(id)));
  },
};
