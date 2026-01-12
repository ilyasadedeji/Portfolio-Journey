// src/config/pricing.js
// Qonvoy pricing structure for Abuja, Nigeria

export const PRICING = {
  // Base fares (in Naira)
  STANDARD: {
    baseFare: 500,
    perKm: 150,
    perMinute: 20,
    minimumFare: 800,
    surgeFactor: 1.0,
    bookingFee: 100,
  },
  
  PREMIUM: {
    baseFare: 1500,
    perKm: 300,
    perMinute: 40,
    minimumFare: 2000,
    surgeFactor: 1.0,
    bookingFee: 200,
  },
};

export const CANCELLATION_FEE = {
  PASSENGER: {
    afterAcceptance: 500,
    afterArrival: 1000,
  },
  DRIVER: {
    penalty: 200,
  },
};

export const SERVICE_FEATURES = {
  STANDARD: {
    name: 'Standard',
    description: 'Comfortable rides for everyday commutes',
    icon: '🚗',
    color: '#8C8C8C',
    features: [
      'Professional drivers',
      'Clean, air-conditioned vehicles',
      'Standard sedan or similar',
      'Real-time tracking',
      'In-app support',
    ],
  },
  
  PREMIUM: {
    name: 'Premium CEO',
    description: 'Executive experience with luxury amenities',
    icon: '⭐',
    color: '#D4AF37',
    features: [
      'Luxury vehicles (SUVs, executive sedans)',
      'Top-rated executive chauffeurs',
      'Priority pickup (3-min guarantee)',
      'Complimentary water & phone charger',
      'Personalized ride preferences',
      'Premium leather seats',
      'Privacy & professionalism',
    ],
  },
};

export const calculateFare = (distanceKm, durationMin, serviceType = 'STANDARD') => {
  const pricing = PRICING[serviceType];
  
  const baseFare = pricing.baseFare;
  const distanceFare = distanceKm * pricing.perKm;
  const timeFare = durationMin * pricing.perMinute;
  const bookingFee = pricing.bookingFee;
  
  const subtotal = baseFare + distanceFare + bookingFee;
  const surgeFare = subtotal * (pricing.surgeFactor - 1);
  
  let total = subtotal + surgeFare;
  
  if (total < pricing.minimumFare) {
    total = pricing.minimumFare;
  }
  
  return {
    baseFare,
    distanceFare: Math.round(distanceFare),
    timeFare: Math.round(timeFare),
    bookingFee,
    surgeFare: Math.round(surgeFare),
    subtotal: Math.round(subtotal),
    total: Math.round(total),
    serviceType,
    distanceKm: distanceKm.toFixed(2),
    durationMin: Math.round(durationMin),
  };
};

export const formatCurrency = (amount) => {
  return `₦${amount.toLocaleString('en-NG')}`;
};