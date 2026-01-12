// App.js
// Root component - Entry point of the app

import React, { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { AuthProvider } from './src/context/AuthContext';
import RootNavigator from './src/navigation';
import { auth, db } from './firebase.config'; 

export default function App() {
  useEffect(() => {
    // These logs will now work because of the imports added above
    console.log('Firebase Auth:', auth ? '✅ Connected' : '❌ Not connected');
    console.log('Firestore:', db ? '✅ Connected' : '❌ Not connected');
  }, []);

  return (
    <AuthProvider>
      <StatusBar style="auto" />
      <RootNavigator />
    </AuthProvider>
  );
}

/*
 * APP STRUCTURE:
 * 
 * App.js (You are here)
 * └── AuthProvider (Manages authentication state)
 *     └── RootNavigator (Decides Auth vs Main navigation)
 *         ├── AuthStack (if not logged in)
 *         │   ├── SplashScreen
 *         │   ├── OnboardingScreen
 *         │   ├── PhoneLoginScreen
 *         │   └── OTPVerificationScreen
 *         │
 *         └── MainTabs (if logged in)
 *             ├── HomeScreen (Map + Book)
 *             ├── RideHistoryScreen
 *             └── ProfileScreen
 * 
 * HOW IT WORKS:
 * 1. AuthProvider wraps entire app
 * 2. Listens to Firebase auth state changes
 * 3. When user logs in, automatically switches to MainTabs
 * 4. When user logs out, automatically switches to AuthStack
 */