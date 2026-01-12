// src/types/store.types.ts
import { User } from './user.types';
import { Ride, FareEstimate, Coordinates } from './ride.types'; // Import Coordinates
import { Driver } from './user.types';

export interface AuthState {
  isAuthenticated: boolean;
  isLoading: boolean;
  user: User | null;
  token: string | null;
  error: string | null;
}

export interface RideState {
  currentRide: Ride | null;
  rideHistory: Ride[];
  isLoading: boolean;
  error: string | null;
  fareEstimate: FareEstimate | null;
  nearbyDrivers: Driver[];
}

export interface LocationState {
  currentLocation: Coordinates | null; // Changed from Location
  pickupLocation: Coordinates | null; // Changed from Location
  dropoffLocation: Coordinates | null; // Changed from Location
  isLoading: boolean;
  error: string | null;
}

export interface RootState {
  auth: AuthState;
  ride: RideState;
  location: LocationState;
}