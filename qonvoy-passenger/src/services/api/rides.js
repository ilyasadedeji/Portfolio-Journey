// src/services/api/rides.js
import { db, auth } from '../../../firebase.config';

export const createRide = async (rideData) => {
  try {
    const currentUser = auth.currentUser;
    
    if (!currentUser) {
      return { success: false, error: 'User not authenticated' };
    }

    const ride = {
      passengerId: currentUser.uid,
      driverId: null,
      status: 'pending',
      serviceType: rideData.serviceType,
      
      pickup: {
        address: rideData.pickup.address,
        coordinates: new db.constructor.GeoPoint(
          rideData.pickup.coordinates.latitude,
          rideData.pickup.coordinates.longitude
        ),
        name: rideData.pickup.name || '',
      },
      
      destination: {
        address: rideData.destination.address,
        coordinates: new db.constructor.GeoPoint(
          rideData.destination.coordinates.latitude,
          rideData.destination.coordinates.longitude
        ),
        name: rideData.destination.name || '',
      },
      
      fare: {
        amount: rideData.fare.total,
        currency: 'NGN',
        breakdown: rideData.fare,
        paymentMethod: rideData.paymentMethod || 'card',
        paymentStatus: 'pending',
      },
      
      route: {
        distanceKm: parseFloat(rideData.distance.km),
        durationMin: rideData.duration.minutes,
      },
      
      scheduledTime: rideData.scheduledTime || null,
      passengerNotes: rideData.notes || '',
      preferences: rideData.preferences || {},
      
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const rideRef = await db.collection('rides').add(ride);
    
    console.log('✅ Ride created:', rideRef.id);
    
    return {
      success: true,
      rideId: rideRef.id,
      ride: { id: rideRef.id, ...ride },
    };
  } catch (error) {
    console.error('❌ Error creating ride:', error);
    return {
      success: false,
      error: error.message,
    };
  }
};

export const getRide = async (rideId) => {
  try {
    const rideDoc = await db.collection('rides').doc(rideId).get();
    
    if (rideDoc.exists) {
      return {
        success: true,
        ride: { id: rideDoc.id, ...rideDoc.data() },
      };
    }
    
    return { success: false, error: 'Ride not found' };
  } catch (error) {
    console.error('Error fetching ride:', error);
    return { success: false, error: error.message };
  }
};

export const updateRideStatus = async (rideId, status, updates = {}) => {
  try {
    await db.collection('rides').doc(rideId).update({
      status,
      ...updates,
      updatedAt: new Date(),
    });
    
    console.log(`✅ Ride ${rideId} updated to: ${status}`);
    
    return { success: true };
  } catch (error) {
    console.error('Error updating ride:', error);
    return { success: false, error: error.message };
  }
};

export const cancelRide = async (rideId, reason, cancelledBy) => {
  try {
    await db.collection('rides').doc(rideId).update({
      status: 'cancelled',
      cancellation: {
        reason,
        cancelledBy,
        cancelledAt: new Date(),
      },
      updatedAt: new Date(),
    });
    
    return { success: true };
  } catch (error) {
    console.error('Error cancelling ride:', error);
    return { success: false, error: error.message };
  }
};

export const getUserRides = async (userId, limit = 20) => {
  try {
    const ridesSnapshot = await db
      .collection('rides')
      .where('passengerId', '==', userId)
      .orderBy('createdAt', 'desc')
      .limit(limit)
      .get();
    
    const rides = ridesSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    }));
    
    return {
      success: true,
      rides,
    };
  } catch (error) {
    console.error('Error fetching ride history:', error);
    return { success: false, error: error.message };
  }
};