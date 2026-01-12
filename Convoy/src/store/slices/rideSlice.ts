// src/store/slices/rideSlice.ts
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { RideState, Ride, RideRequest, FareEstimate } from '../../types';
import * as RideAPI from '../../api/rides.api';

const initialState: RideState = {
  currentRide: null,
  rideHistory: [],
  isLoading: false,
  error: null,
  fareEstimate: null,
  nearbyDrivers: [],
};

// Async thunks
export const requestRide = createAsyncThunk(
  'ride/request',
  async (data: RideRequest, { rejectWithValue }) => {
    try {
      const response = await RideAPI.requestRide(data);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Ride request failed');
    }
  }
);

export const getFareEstimate = createAsyncThunk(
  'ride/fareEstimate',
  async (data: Pick<RideRequest, 'pickupLocation' | 'dropoffLocation' | 'type'>, { rejectWithValue }) => {
    try {
      const response = await RideAPI.getFareEstimate(data);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Fare estimate failed');
    }
  }
);

export const cancelRide = createAsyncThunk(
  'ride/cancel',
  async (rideId: string, { rejectWithValue }) => {
    try {
      await RideAPI.cancelRide(rideId);
      return rideId;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Ride cancellation failed');
    }
  }
);

export const getRideHistory = createAsyncThunk(
  'ride/history',
  async (_, { rejectWithValue }) => {
    try {
      const response = await RideAPI.getRideHistory();
      return response;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to fetch ride history');
    }
  }
);

export const rateRide = createAsyncThunk(
  'ride/rate',
  async ({ rideId, rating, review }: { rideId: string; rating: number; review?: string }, { rejectWithValue }) => {
    try {
      const response = await RideAPI.rateRide(rideId, rating, review);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.message || 'Rating submission failed');
    }
  }
);

const rideSlice = createSlice({
  name: 'ride',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearFareEstimate: (state) => {
      state.fareEstimate = null;
    },
    updateCurrentRide: (state, action: PayloadAction<Ride>) => {
      state.currentRide = action.payload;
    },
    clearCurrentRide: (state) => {
      state.currentRide = null;
    },
  },
  extraReducers: (builder) => {
    // Request Ride
    builder
      .addCase(requestRide.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(requestRide.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentRide = action.payload;
      })
      .addCase(requestRide.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // Get Fare Estimate
    builder
      .addCase(getFareEstimate.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getFareEstimate.fulfilled, (state, action) => {
        state.isLoading = false;
        state.fareEstimate = action.payload;
      })
      .addCase(getFareEstimate.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // Cancel Ride
    builder
      .addCase(cancelRide.fulfilled, (state) => {
        state.currentRide = null;
      });

    // Get Ride History
    builder
      .addCase(getRideHistory.fulfilled, (state, action) => {
        state.rideHistory = action.payload;
      });

    // Rate Ride
    builder
      .addCase(rateRide.fulfilled, (state, action) => {
        // Update ride in history
        const index = state.rideHistory.findIndex(r => r.id === action.payload.id);
        if (index !== -1) {
          state.rideHistory[index] = action.payload;
        }
      });
  },
});

export const { clearError, clearFareEstimate, updateCurrentRide, clearCurrentRide } = rideSlice.actions;
export default rideSlice.reducer;