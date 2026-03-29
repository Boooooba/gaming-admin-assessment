export interface PaginatedResponse<T> {
  data: T[];
  totalCount: number;
}

export interface ApiError {
  message: string;
  status: number;
}

export interface ListParams {
  page?: number;
  pageSize?: number;
  sortField?: string;
  sortDirection?: 'asc' | 'desc';
  [key: string]: unknown;
}
