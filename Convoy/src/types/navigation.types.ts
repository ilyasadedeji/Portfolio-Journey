// src/types/navigation.types.ts
import { StackNavigationProp } from '@react-navigation/stack';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { RouteProp } from '@react-navigation/native';

// Auth Stack
export type AuthStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  Login: undefined;
  OTP: { phoneNumber: string };
  Register: { phoneNumber: string };
};

// Rider Stack
export type RiderStackParamList = {
  RiderTabs: undefined;
  BookRide: undefined;
  ActiveRide: { rideId: string };
  RideDetails: { rideId: string };
  PaymentMethods: undefined;
  AddPaymentMethod: undefined;
  EditProfile: undefined;
  SavedLocations: undefined;
  Support: undefined;
};

// Rider Tabs
export type RiderTabParamList = {
  Home: undefined;
  RideHistory: undefined;
  Wallet: undefined;
  Profile: undefined;
};

// Driver Stack
export type DriverStackParamList = {
  DriverHome: undefined;
  RideRequest: { rideId: string };
  ActiveRide: { rideId: string };
  Earnings: undefined;
  DriverProfile: undefined;
};

// Root Stack
export type RootStackParamList = {
  Auth: undefined;
  RiderApp: undefined;
  DriverApp: undefined;
};

// Navigation Props
export type AuthNavigationProp = StackNavigationProp<AuthStackParamList>;
export type RiderNavigationProp = StackNavigationProp<RiderStackParamList>;
export type RiderTabNavigationProp = BottomTabNavigationProp<RiderTabParamList>;
export type DriverNavigationProp = StackNavigationProp<DriverStackParamList>;

// Route Props
export type OTPRouteProp = RouteProp<AuthStackParamList, 'OTP'>;
export type ActiveRideRouteProp = RouteProp<RiderStackParamList, 'ActiveRide'>;