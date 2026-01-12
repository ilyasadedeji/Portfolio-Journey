// src/types/ride.types.ts
export enum RideStatus {
  REQUESTING = 'requesting',
  ACCEPTED = 'accepted',
  DRIVER_ARRIVING = 'driver_arriving',
  DRIVER_ARRIVED = 'driver_arrived',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
}

export enum RideType {
  STANDARD = 'standard',
  CEO = 'ceo',
}

// Renamed from Location to Coordinates
export interface Coordinates {
  latitude: number;
  longitude: number;
  address?: string;
}

export interface Ride {
  id: string;
  riderId: string;
  driverId?: string;
  type: RideType;
  status: RideStatus;
  
  // Locations - using Coordinates instead of Location
  pickupLocation: Coordinates;
  dropoffLocation: Coordinates;
  currentLocation?: Coordinates;
  
  // Timing
  requestedAt: string;
  acceptedAt?: string;
  startedAt?: string;
  completedAt?: string;
  scheduledFor?: string;
  
  // Pricing
  estimatedFare: number;
  actualFare?: number;
  distance?: number; // in km
  duration?: number; // in minutes
  
  // Payment
  paymentMethod: string;
  paymentStatus: 'pending' | 'paid' | 'failed';
  
  // Rating
  riderRating?: number;
  driverRating?: number;
  riderReview?: string;
  
  // Special requests
  notes?: string;
  isRecurring?: boolean;
  
  // Metadata
  verificationCode?: string;
}

export interface RideRequest {
  riderId: string;
  type: RideType;
  pickupLocation: Coordinates;
  dropoffLocation: Coordinates;
  paymentMethod: string;
  scheduledFor?: string;
  notes?: string;
}

export interface FareEstimate {
  rideType: RideType;
  estimatedFare: number;
  distance: number;
  duration: number;
  breakdown: {
    baseFare: number;
    distanceFare: number;
    timeFare: number;
    surgeFare?: number;
  };
}