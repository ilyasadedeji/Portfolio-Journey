// src/services/api/maps.js
import axios from 'axios';
import Constants from 'expo-constants';

const GOOGLE_MAPS_API_KEY = Constants.expoConfig?.extra?.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY;

export const getPlaceDetails = async (placeId) => {
  try {
    const response = await axios.get(
      `https://maps.googleapis.com/maps/api/place/details/json`,
      {
        params: {
          place_id: placeId,
          fields: 'formatted_address,geometry,name',
          key: GOOGLE_MAPS_API_KEY,
        },
      }
    );

    if (response.data.status === 'OK') {
      const place = response.data.result;
      return {
        success: true,
        address: place.formatted_address,
        name: place.name,
        coordinates: {
          latitude: place.geometry.location.lat,
          longitude: place.geometry.location.lng,
        },
      };
    }

    return { success: false, error: 'Place not found' };
  } catch (error) {
    console.error('Error fetching place details:', error);
    return { success: false, error: error.message };
  }
};

export const getDistanceMatrix = async (origin, destination) => {
  try {
    const response = await axios.get(
      `https://maps.googleapis.com/maps/api/distancematrix/json`,
      {
        params: {
          origins: `${origin.latitude},${origin.longitude}`,
          destinations: `${destination.latitude},${destination.longitude}`,
          mode: 'driving',
          key: GOOGLE_MAPS_API_KEY,
        },
      }
    );

    if (response.data.status === 'OK') {
      const element = response.data.rows[0].elements[0];
      
      if (element.status === 'OK') {
        return {
          success: true,
          distance: {
            text: element.distance.text,
            value: element.distance.value,
            km: (element.distance.value / 1000).toFixed(2),
          },
          duration: {
            text: element.duration.text,
            value: element.duration.value,
            minutes: Math.round(element.duration.value / 60),
          },
        };
      }
    }

    return { success: false, error: 'Route not found' };
  } catch (error) {
    console.error('Error calculating distance:', error);
    return { success: false, error: error.message };
  }
};

export const reverseGeocode = async (latitude, longitude) => {
  try {
    const response = await axios.get(
      `https://maps.googleapis.com/maps/api/geocode/json`,
      {
        params: {
          latlng: `${latitude},${longitude}`,
          key: GOOGLE_MAPS_API_KEY,
        },
      }
    );

    if (response.data.status === 'OK' && response.data.results.length > 0) {
      return {
        success: true,
        address: response.data.results[0].formatted_address,
      };
    }

    return { success: false, error: 'Address not found' };
  } catch (error) {
    console.error('Error reverse geocoding:', error);
    return { success: false, error: error.message };
  }
};