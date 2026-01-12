// src/navigation/index.js
import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, Text, ActivityIndicator, Platform } from 'react-native';

import { useAuth } from '../context/AuthContext';
import { COLORS } from '../theme';

// Auth Screens
import SplashScreen from '../screens/auth/SplashScreen';
import OnboardingScreen from '../screens/auth/OnboardingScreen';
import PhoneLoginScreen from '../screens/auth/PhoneLoginScreen';
import OTPVerificationScreen from '../screens/auth/OTPVerificationScreen';

// Main Screens
import HomeScreen from '../screens/main/HomeScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';
import RideHistoryScreen from '../screens/profile/RideHistoryScreen';

// Booking Flow Screens
import BookRideScreen from '../screens/main/BookRideScreen';
import SearchLocationScreen from '../screens/main/SearchLocationScreen';
import RideRequestScreen from '../screens/main/RideRequestScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

/**
 * Authentication Stack
 * Handles login flow before user is authenticated
 */
const AuthStack = () => {
  return (
    <Stack.Navigator 
      screenOptions={{ 
        headerShown: false, 
        animation: 'slide_from_right',
        gestureEnabled: false,
      }}
    >
      <Stack.Screen name="Splash" component={SplashScreen} />
      <Stack.Screen name="Onboarding" component={OnboardingScreen} />
      <Stack.Screen name="PhoneLogin" component={PhoneLoginScreen} />
      <Stack.Screen name="OTPVerification" component={OTPVerificationScreen} />
    </Stack.Navigator>
  );
};

/**
 * Main Bottom Tabs
 * Primary navigation for authenticated users
 */
const MainTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: COLORS.gold,
        tabBarInactiveTintColor: COLORS.gray,
        tabBarStyle: {
          height: Platform.OS === 'ios' ? 85 : 65,
          paddingBottom: Platform.OS === 'ios' ? 25 : 10,
          paddingTop: 10,
          backgroundColor: COLORS.charcoal,
          borderTopWidth: 0,
          elevation: 0,
          shadowOpacity: 0,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
          marginBottom: Platform.OS === 'ios' ? 0 : 5,
        },
        tabBarIconStyle: {
          marginTop: 5,
        },
      }}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeScreen}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({ color, size }) => (
            <Text style={{ fontSize: size, color }}>🏠</Text>
          ),
        }}
      />
      <Tab.Screen
        name="ActivityTab"
        component={RideHistoryScreen}
        options={{
          tabBarLabel: 'Activity',
          tabBarIcon: ({ color, size }) => (
            <Text style={{ fontSize: size, color }}>📋</Text>
          ),
        }}
      />
      <Tab.Screen
        name="ProfileTab"
        component={ProfileScreen}
        options={{
          tabBarLabel: 'Profile',
          tabBarIcon: ({ color, size }) => (
            <Text style={{ fontSize: size, color }}>👤</Text>
          ),
        }}
      />
    </Tab.Navigator>
  );
};

/**
 * Main App Stack
 * Wraps bottom tabs and booking flow screens
 */
const MainStack = () => {
  return (
    <Stack.Navigator 
      screenOptions={{ 
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      {/* Main tabs */}
      <Stack.Screen name="MainTabs" component={MainTabs} />
      
      {/* Booking Flow Screens */}
      <Stack.Screen 
        name="BookRide" 
        component={BookRideScreen}
        options={{
          presentation: 'modal',
          animation: 'slide_from_bottom',
        }}
      />
      <Stack.Screen 
        name="SearchLocation" 
        component={SearchLocationScreen}
        options={{
          presentation: 'card',
        }}
      />
      <Stack.Screen 
        name="RideRequest" 
        component={RideRequestScreen}
        options={{
          presentation: 'modal',
          gestureEnabled: false,
        }}
      />
    </Stack.Navigator>
  );
};

/**
 * Root Navigator
 * Switches between Auth and Main based on authentication state
 */
const RootNavigator = () => {
  const { user, loading } = useAuth();
  
  useEffect(() => {
    console.log('🚦 Navigation state:', {
      authenticated: !!user,
      loading,
      userName: user?.name || 'Not set',
    });
  }, [user, loading]);
  
  // Show loading screen during auth initialization
  if (loading) {
    return (
      <View style={{ 
        flex: 1, 
        justifyContent: 'center', 
        alignItems: 'center', 
        backgroundColor: COLORS.black 
      }}>
        <ActivityIndicator size="large" color={COLORS.gold} />
        <Text style={{ 
          color: COLORS.white, 
          marginTop: 16,
          fontSize: 14,
        }}>
          Initializing Qonvoy...
        </Text>
      </View>
    );
  }
  
  return (
    <NavigationContainer>
      {user ? <MainStack /> : <AuthStack />}
    </NavigationContainer>
  );
};

export default RootNavigator;

/*
 * NAVIGATION STRUCTURE:
 * 
 * ┌─────────────────────────────────────┐
 * │         NOT AUTHENTICATED           │
 * ├─────────────────────────────────────┤
 * │ AuthStack:                          │
 * │  ├── Splash                         │
 * │  ├── Onboarding                     │
 * │  ├── PhoneLogin                     │
 * │  └── OTPVerification                │
 * └─────────────────────────────────────┘
 * 
 * ┌─────────────────────────────────────┐
 * │           AUTHENTICATED             │
 * ├─────────────────────────────────────┤
 * │ MainStack:                          │
 * │  ├── MainTabs (Bottom Navigation)   │
 * │  │   ├── Home                       │
 * │  │   ├── Activity                   │
 * │  │   └── Profile                    │
 * │  │                                  │
 * │  └── Booking Flow (Modals)         │
 * │      ├── BookRide                   │
 * │      ├── SearchLocation             │
 * │      └── RideRequest                │
 * └─────────────────────────────────────┘
 */