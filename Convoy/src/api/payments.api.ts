
// src/api/payments.api.ts
import { apiClient } from './client';
import { PaymentMethod, ApiResponse } from '../types';

export const getPaymentMethods = async (): Promise<PaymentMethod[]> => {
  const response = await apiClient.get<ApiResponse<PaymentMethod[]>>('/payments/methods');
  return response.data.data!;
};

export const addPaymentMethod = async (data: {
  type: 'card';
  cardNumber: string;
  expiryMonth: string;
  expiryYear: string;
  cvv: string;
}): Promise<PaymentMethod> => {
  const response = await apiClient.post<ApiResponse<PaymentMethod>>('/payments/methods', data);
  return response.data.data!;
};

export const deletePaymentMethod = async (methodId: string): Promise<void> => {
  await apiClient.delete(`/payments/methods/${methodId}`);
};

export const setDefaultPaymentMethod = async (methodId: string): Promise<void> => {
  await apiClient.patch(`/payments/methods/${methodId}/set-default`);
};

export const initializePayment = async (data: {
  amount: number;
  paymentMethodId: string;
  rideId: string;
}): Promise<{ paymentUrl?: string; reference: string }> => {
  const response = await apiClient.post<ApiResponse<any>>('/payments/initialize', data);
  return response.data.data!;
};

export const verifyPayment = async (reference: string): Promise<{ status: string }> => {
  const response = await apiClient.get<ApiResponse<any>>(`/payments/verify/${reference}`);
  return response.data.data!;
};