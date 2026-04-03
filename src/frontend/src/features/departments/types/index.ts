export interface Department {
  id: string;
  name: string;
  code: string;
  description: string | null;
  branchId: string;
  branchName: string;
  managerId: string | null;
  managerName: string | null;
  isActive: boolean;
  createdAt: string;
}

export interface CreateDepartmentRequest {
  name: string;
  code: string;
  description?: string;
  branchId: string;
  managerId?: string;
}

export interface UpdateDepartmentRequest extends CreateDepartmentRequest {
  id: string;
  isActive: boolean;
}

export interface GetDepartmentsParams {
  searchTerm?: string;
  branchId?: string;
  pageNumber?: number;
  pageSize?: number;
}
