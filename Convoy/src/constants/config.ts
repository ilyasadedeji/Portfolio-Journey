// src/constants/config.ts
export const Config = {
  // App Info
  APP_NAME: 'Convoy',
  APP_SLOGAN: 'Move like a CEO',
  
  // API
  API_BASE_URL: process.env.API_BASE_URL || 'https://api.convoy.ng/v1',
  API_TIMEOUT: 30000,
  
  // Map
  INITIAL_REGION: {
    latitude: 9.0765,     // Abuja coordinates
    longitude: 7.3986,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  },
  
  // Ride Types
  RIDE_TYPES: {
    STANDARD: 'standard',
    CEO: 'ceo',
  },
  
  // Pricing (Base fare in Naira)
  BASE_FARE: {
    standard: 500,
    ceo: 1000,
  },
  
  RATE_PER_KM: {
    standard: 150,
    ceo: 250,
  },
  
  RATE_PER_MINUTE: {
    standard: 20,
    ceo: 35,
  },
  
  // Minimum fare
  MIN_FARE: {
    standard: 800,
    ceo: 1500,
  },
  
  // App Settings
  OTP_LENGTH: 6,
  PHONE_LENGTH: 11,
  RATING_MAX: 5,
  
  // Driver Settings
  DRIVER_SEARCH_RADIUS: 5, // km
  MAX_WAIT_TIME: 300, // seconds (5 minutes)
  
  // Payment
  PAYSTACK_PUBLIC_KEY: process.env.PAYSTACK_PUBLIC_KEY || '',
  
  // Support
  SUPPORT_PHONE: '+234 800 000 0000',
  SUPPORT_EMAIL: 'support@convoy.ng',
} as const;