
// src/api/rides.api.ts
import { apiClient } from './client';
import {
  Ride,
  RideRequest,
  FareEstimate,
  Coordinates as Location,
  RideType,
  ApiResponse,
  PaginatedResponse,
} from '../types';

export const requestRide = async (data: RideRequest): Promise<Ride> => {
  const response = await apiClient.post<ApiResponse<Ride>>('/rides/request', data);
   return response.data.data!; 
};

export const getFareEstimate = async (data: {
  pickupLocation: Location;
  dropoffLocation: Location;
  type: RideType;
}): Promise<FareEstimate> => {
  const response = await apiClient.post<ApiResponse<FareEstimate>>('/rides/fare-estimate', data);
   return response.data.data!; 
};

export const getRideById = async (rideId: string): Promise<Ride> => {
  const response = await apiClient.get<ApiResponse<Ride>>(`/rides/${rideId}`);
  return response.data.data!; 
};

export const cancelRide = async (rideId: string): Promise<void> => {
  await apiClient.post(`/rides/${rideId}/cancel`);
};

export const getRideHistory = async (page = 1, limit = 20): Promise<Ride[]> => {
  const response = await apiClient.get<ApiResponse<PaginatedResponse<Ride>>>(
    `/rides/history?page=${page}&limit=${limit}`
  );
    return response.data.data!;   
};

export const rateRide = async (
  rideId: string,
  rating: number,
  review?: string
): Promise<Ride> => {
  const response = await apiClient.post<ApiResponse<Ride>>(`/rides/${rideId}/rate`, {
    rating,
    review,
  });
  return response.data.data!; 
};

export const getNearbyDrivers = async (location: Location, rideType: RideType): Promise<any[]> => {
  const response = await apiClient.post<ApiResponse<any[]>>('/rides/nearby-drivers', {
    location,
    rideType,
  });
  return response.data.data!; 
};