// src/api/locations.api.ts
import { apiClient } from './client';
import { SavedLocation, Coordinates as Location, ApiResponse } from '../types';

export const getSavedLocations = async (): Promise<SavedLocation[]> => {
  const response = await apiClient.get<ApiResponse<SavedLocation[]>>('/locations/saved');
  return response.data.data!; 
};

export const addSavedLocation = async (data: {
  label: string;
  address: string;
  location: Location;
}): Promise<SavedLocation> => {
  const response = await apiClient.post<ApiResponse<SavedLocation>>('/locations/saved', data);
  return response.data.data!; 
};

export const deleteSavedLocation = async (locationId: string): Promise<void> => {
  await apiClient.delete(`/locations/saved/${locationId}`);
};

export const geocodeAddress = async (address: string): Promise<Location> => {
  const response = await apiClient.get<ApiResponse<Location>>(
    `/locations/geocode?address=${encodeURIComponent(address)}`
  );
  return response.data.data!; 
};

export const reverseGeocode = async (location: Location): Promise<string> => {
  const response = await apiClient.post<ApiResponse<{ address: string }>>(
    '/locations/reverse-geocode',
    location
  );
  return response.data.data!.address;
};