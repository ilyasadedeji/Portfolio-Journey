// src/types/user.types.ts
import { Coordinates } from './ride.types'; // Import the renamed type

export enum UserRole {
  RIDER = 'rider',
  DRIVER = 'driver',
  ADMIN = 'admin',
}

export interface User {
  id: string;
  phoneNumber: string;
  firstName: string;
  lastName: string;
  email?: string;
  profilePhoto?: string;
  role: UserRole;
  isVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Rider extends User {
  role: UserRole.RIDER;
  corporateAccount?: CorporateAccount;
  preferences: RiderPreferences;
  paymentMethods: PaymentMethod[];
  savedLocations: SavedLocation[];
}

export interface Driver extends User {
  role: UserRole.DRIVER;
  licenseNumber: string;
  vehicleInfo: Vehicle;
  rating: number;
  totalRides: number;
  isOnline: boolean;
  currentLocation?: Coordinates; // Changed from Location
  documents: DriverDocument[];
}

export interface RiderPreferences {
  temperature?: string;
  musicPreference?: 'none' | 'soft' | 'choice';
  conversationLevel?: 'silent' | 'minimal' | 'friendly';
  preferredDrivers: string[];
}

export interface CorporateAccount {
  companyId: string;
  companyName: string;
  employeeId: string;
  monthlyLimit?: number;
}

export interface PaymentMethod {
  id: string;
  type: 'card' | 'wallet' | 'corporate';
  last4?: string;
  brand?: string;
  isDefault: boolean;
}

export interface SavedLocation {
  id: string;
  label: string; // 'Home', 'Work', 'Custom'
  address: string;
  location: Coordinates; // Changed from Location
}

export interface Vehicle {
  make: string;
  model: string;
  year: number;
  color: string;
  plateNumber: string;
  vehicleClass: 'standard' | 'ceo';
  photos: string[];
}

export interface DriverDocument {
  type: 'license' | 'insurance' | 'registration' | 'photo';
  url: string;
  expiryDate?: string;
  isVerified: boolean;
}