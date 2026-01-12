
// src/store/slices/locationSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { LocationState, Coordinates  } from '../../types';

const initialState: LocationState = {
  currentLocation: null,
  pickupLocation: null,
  dropoffLocation: null,
  isLoading: false,
  error: null,
};

const locationSlice = createSlice({
  name: 'location',
  initialState,
  reducers: {
    setCurrentLocation: (state, action: PayloadAction<Coordinates>) => {
      state.currentLocation = action.payload;
    },
    setPickupLocation: (state, action: PayloadAction<Coordinates >) => {
      state.pickupLocation = action.payload;
    },

    setDropoffLocation: (state, action: PayloadAction<Coordinates >) => {
      state.dropoffLocation = action.payload;
    },
    clearLocations: (state) => {
      state.pickupLocation = null;
      state.dropoffLocation = null;
    },
    setLocationError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
    },
    clearLocationError: (state) => {
      state.error = null;
    },
  },
});

export const {
  setCurrentLocation,
  setPickupLocation,
  setDropoffLocation,
  clearLocations,
  setLocationError,
  clearLocationError,
} = locationSlice.actions;

export default locationSlice.reducer;