
// src/api/driver.api.ts (For driver app)
import { apiClient } from './client';
import { Ride, ApiResponse } from '../types';

export const updateDriverLocation = async (location: Location): Promise<void> => {
  await apiClient.post('/driver/location', location);
};

export const updateDriverStatus = async (isOnline: boolean): Promise<void> => {
  await apiClient.patch('/driver/status', { isOnline });
};

export const acceptRide = async (rideId: string): Promise<Ride> => {
  const response = await apiClient.post<ApiResponse<Ride>>(`/driver/rides/${rideId}/accept`);
  return response.data.data!;
};

export const rejectRide = async (rideId: string, reason?: string): Promise<void> => {
  await apiClient.post(`/driver/rides/${rideId}/reject`, { reason });
};

export const startRide = async (rideId: string): Promise<Ride> => {
  const response = await apiClient.post<ApiResponse<Ride>>(`/driver/rides/${rideId}/start`);
  return response.data.data!;
};

export const completeRide = async (rideId: string): Promise<Ride> => {
  const response = await apiClient.post<ApiResponse<Ride>>(`/driver/rides/${rideId}/complete`);
  return response.data.data!;
};

export const getDriverEarnings = async (
  startDate: string,
  endDate: string
): Promise<{
  totalEarnings: number;
  totalRides: number;
  averageRating: number;
  breakdown: any[];
}> => {
  const response = await apiClient.get<ApiResponse<any>>(
    `/driver/earnings?startDate=${startDate}&endDate=${endDate}`
  );
  return response.data.data!;
};
