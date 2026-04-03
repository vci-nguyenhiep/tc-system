import api from '../../../shared/services/api';
import type { ApiResponse, PaginatedResponse } from '../../../shared/types/api';
import type { Department, CreateDepartmentRequest, UpdateDepartmentRequest, GetDepartmentsParams } from '../types';

const departmentService = {
  getAll: (params?: GetDepartmentsParams) =>
    api.get<PaginatedResponse<Department>>('/departments', { params }),

  getById: (id: string) =>
    api.get<ApiResponse<Department>>(`/departments/${id}`),

  create: (data: CreateDepartmentRequest) =>
    api.post<ApiResponse<Department>>('/departments', data),

  update: (id: string, data: UpdateDepartmentRequest) =>
    api.put<ApiResponse<Department>>(`/departments/${id}`, data),

  delete: (id: string) =>
    api.delete<ApiResponse<void>>(`/departments/${id}`),
};

export default departmentService;
