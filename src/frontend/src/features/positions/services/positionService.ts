import api from '../../../shared/services/api';
import type { ApiResponse, PaginatedResponse } from '../../../shared/types/api';
import type { Position, CreatePositionRequest, UpdatePositionRequest, GetPositionsParams } from '../types';

const positionService = {
  getAll: (params?: GetPositionsParams) =>
    api.get<PaginatedResponse<Position>>('/positions', { params }),

  getById: (id: string) =>
    api.get<ApiResponse<Position>>(`/positions/${id}`),

  create: (data: CreatePositionRequest) =>
    api.post<ApiResponse<Position>>('/positions', data),

  update: (id: string, data: UpdatePositionRequest) =>
    api.put<ApiResponse<Position>>(`/positions/${id}`, data),

  delete: (id: string) =>
    api.delete<ApiResponse<void>>(`/positions/${id}`),
};

export default positionService;
