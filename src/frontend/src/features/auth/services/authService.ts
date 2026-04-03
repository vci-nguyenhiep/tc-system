import api from '../../../shared/services/api';
import type { ApiResponse } from '../../../shared/types/api';
import type { LoginRequest, LoginResponse, RefreshTokenRequest, User } from '../../../shared/types/common';

const authService = {
  login: (data: LoginRequest) =>
    api.post<ApiResponse<LoginResponse>>('/auth/login', data),

  refreshToken: (data: RefreshTokenRequest) =>
    api.post<ApiResponse<LoginResponse>>('/auth/refresh-token', data),

  getCurrentUser: () =>
    api.get<ApiResponse<User>>('/auth/me'),
};

export default authService;
