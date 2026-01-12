// src/context/AuthContext.js - COMPAT MODE
// Global authentication state management using Context API

import React, { createContext, useState, useEffect, useContext } from 'react';
import { auth, db } from '../../firebase.config.js';

const AuthContext = createContext({});

export const AuthProvider = ({ children }) => {
  const [authUser, setAuthUser] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Listen to Firebase auth state changes
  useEffect(() => {
    console.log('🔄 Setting up auth listener...');
    
    if (!auth) {
      console.error('❌ Auth object is undefined!');
      setLoading(false);
      return;
    }

    const unsubscribe = auth.onAuthStateChanged(async (firebaseUser) => {
      console.log('👤 Auth state changed:', firebaseUser ? 'User found' : 'No user');
      setAuthUser(firebaseUser);
      
      if (firebaseUser) {
        await fetchUserProfile(firebaseUser.uid, firebaseUser);
      } else {
        setUser(null);
      }
      
      setLoading(false);
    });

    return () => {
      console.log('🧹 Cleaning up auth listener');
      unsubscribe();
    };
  }, []);

  const fetchUserProfile = async (userId, firebaseUser) => {
    try {
      console.log('📥 Fetching user profile for:', userId);
      const userDoc = await db.collection('users').doc(userId).get();
      
      if (userDoc.exists) {
        console.log('✅ User profile found');
        setUser({ id: userDoc.id, ...userDoc.data() });
      } else {
        console.log('📝 Creating new user profile');
        
        // Get phone number from firebaseUser or from local storage for dev mode
        let phoneNumber = firebaseUser?.phoneNumber || '';
        
        // For anonymous auth in dev mode, we need to get the phone from elsewhere
        if (!phoneNumber && firebaseUser?.isAnonymous) {
          // Try to get from local storage or use a default
          phoneNumber = global.devPhoneNumber || '';
          console.log('📱 Using dev phone number:', phoneNumber);
        }
        
        const defaultProfile = {
          phone: phoneNumber,
          name: '',
          email: '',
          profilePhoto: '',
          role: 'passenger',
          wallet: {
            balance: 0,
            currency: 'NGN',
          },
          preferences: {
            temperature: 'cool',
            music: 'none',
            conversation: 'minimal',
          },
          createdAt: new Date(),
          updatedAt: new Date(),
          isDevelopment: firebaseUser?.isAnonymous || false,
        };
        
        await db.collection('users').doc(userId).set(defaultProfile);
        setUser({ id: userId, ...defaultProfile });
        console.log('✅ New user profile created');
      }
    } catch (error) {
      console.error('❌ Error fetching user profile:', error);
      setUser(null);
    }
  };

  const updateUserProfile = async (updates) => {
    if (!authUser) {
      console.warn('⚠️ Cannot update profile: No user logged in');
      return { success: false, error: 'No user logged in' };
    }

    try {
      console.log('📝 Updating user profile...');
      await db.collection('users').doc(authUser.uid).set(
        {
          ...updates,
          updatedAt: new Date(),
        },
        { merge: true }
      );

      setUser((prev) => ({ ...prev, ...updates }));
      console.log('✅ Profile updated successfully');
      
      return { success: true };
    } catch (error) {
      console.error('❌ Error updating user profile:', error);
      return { success: false, error: error.message };
    }
  };

  const signOut = async () => {
    try {
      console.log('👋 Signing out...');
      await auth.signOut();
      setAuthUser(null);
      setUser(null);
      // Clear dev phone number
      global.devPhoneNumber = null;
      console.log('✅ Signed out successfully');
      return { success: true };
    } catch (error) {
      console.error('❌ Error signing out:', error);
      return { success: false, error: error.message };
    }
  };

  const value = {
    user,
    authUser,
    loading,
    updateUserProfile,
    signOut,
    fetchUserProfile: (userId) => fetchUserProfile(userId, authUser),
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export default AuthContext;