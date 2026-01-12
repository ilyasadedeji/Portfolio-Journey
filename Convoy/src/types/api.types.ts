import { User } from "./user.types";

// src/types/api.types.ts
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  page: number;
  limit: number;
  total: number;
  hasMore: boolean;
}

export interface LoginRequest {
  phoneNumber: string;
}

export interface LoginResponse {
  otpSent: boolean;
  expiresIn: number;
}

export interface VerifyOTPRequest {
  phoneNumber: string;
  otp: string;
}

export interface AuthResponse {
  token: string;
  refreshToken: string;
  user: User;
}