export interface Position {
  id: string;
  name: string;
  code: string;
  description: string | null;
  departmentId: string;
  departmentName: string;
  level: number | null;
  isActive: boolean;
  createdAt: string;
}

export interface CreatePositionRequest {
  name: string;
  code: string;
  description?: string;
  departmentId: string;
  level?: number;
}

export interface UpdatePositionRequest extends CreatePositionRequest {
  id: string;
  isActive: boolean;
}

export interface GetPositionsParams {
  searchTerm?: string;
  departmentId?: string;
  pageNumber?: number;
  pageSize?: number;
}
