import api from '../../../shared/services/api';
import type { ApiResponse, PaginatedResponse } from '../../../shared/types/api';
import type { Branch, CreateBranchRequest, UpdateBranchRequest, GetBranchesParams } from '../types';

const branchService = {
  getAll: (params?: GetBranchesParams) =>
    api.get<PaginatedResponse<Branch>>('/branches', { params }),

  getById: (id: string) =>
    api.get<ApiResponse<Branch>>(`/branches/${id}`),

  create: (data: CreateBranchRequest) =>
    api.post<ApiResponse<Branch>>('/branches', data),

  update: (id: string, data: UpdateBranchRequest) =>
    api.put<ApiResponse<Branch>>(`/branches/${id}`, data),

  delete: (id: string) =>
    api.delete<ApiResponse<void>>(`/branches/${id}`),
};

export default branchService;
