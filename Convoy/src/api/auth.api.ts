// src/api/auth.api.ts
import { apiClient } from './client';
import {
  LoginRequest,
  LoginResponse,
  VerifyOTPRequest,
  AuthResponse,
  ApiResponse,
} from '../types';

export const login = async (data: LoginRequest): Promise<LoginResponse> => {
  const response = await apiClient.post<ApiResponse<LoginResponse>>('/auth/login', data);
  return response.data.data!;
};

export const verifyOTP = async (data: VerifyOTPRequest): Promise<AuthResponse> => {
  const response = await apiClient.post<ApiResponse<AuthResponse>>('/auth/verify-otp', data);
  return response.data.data!;
};

export const register = async (data: {
  phoneNumber: string;
  firstName: string;
  lastName: string;
  email?: string;
}): Promise<AuthResponse> => {
  const response = await apiClient.post<ApiResponse<AuthResponse>>('/auth/register', data);
    return response.data.data!;
};

export const refreshToken = async (refreshToken: string): Promise<{ token: string }> => {
  const response = await apiClient.post<ApiResponse<{ token: string }>>(
    '/auth/refresh',
    { refreshToken }
  );
  return response.data.data!;
};

export const updateProfile = async (data: {
  firstName?: string;
  lastName?: string;
  email?: string;
  profilePhoto?: string;
}): Promise<any> => {
  const response = await apiClient.patch('/auth/profile', data);
  return response;
};
