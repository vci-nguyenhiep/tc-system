export interface Branch {
  id: string;
  name: string;
  code: string;
  address: string | null;
  phoneNumber: string | null;
  email: string | null;
  isActive: boolean;
  createdAt: string;
}

export interface CreateBranchRequest {
  name: string;
  code: string;
  address?: string;
  phoneNumber?: string;
  email?: string;
}

export interface UpdateBranchRequest extends CreateBranchRequest {
  id: string;
  isActive: boolean;
}

export interface GetBranchesParams {
  searchTerm?: string;
  pageNumber?: number;
  pageSize?: number;
}
