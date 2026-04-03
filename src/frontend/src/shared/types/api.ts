export interface ApiResponse<T> {
  succeeded: boolean;
  data: T;
  message: string;
  errors: string[];
}

export interface PaginatedResponse<T> {
  succeeded: boolean;
  data: T[];
  pagination: {
    pageNumber: number;
    pageSize: number;
    totalCount: number;
    totalPages: number;
  };
}

export interface SelectOption {
  label: string;
  value: string | number;
}
