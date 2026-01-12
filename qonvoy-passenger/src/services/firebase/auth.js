// src/services/firebase/auth.js
import { auth } from '../../../firebase.config.js';

// Development mode flag - controlled by environment variable
// Set EXPO_PUBLIC_USE_DEV_AUTH=false in .env to use real Firebase Phone Auth
const DEV_MODE = process.env.EXPO_PUBLIC_USE_DEV_AUTH === 'true';

// Log the current auth mode on startup
console.log('🔧 Auth Mode:', DEV_MODE ? 'DEVELOPMENT (Mock OTP: 123456)' : 'PRODUCTION (Real SMS)');

/**
 * Send SMS verification code to phone number
 * Development: Uses mock verification
 * Production: Uses Firebase Phone Auth
 */
export const sendPhoneVerification = async (phoneNumber) => {
  try {
    console.log('📱 Sending SMS verification to:', phoneNumber);
    
    // Development Mode - Mock OTP
    if (DEV_MODE) {
      console.log('🔧 DEVELOPMENT MODE - Using mock OTP');
      console.log('📋 Use code: 123456 to verify');
      
      return {
        success: true,
        confirmation: {
          verificationId: 'dev_' + Date.now(),
          phoneNumber: phoneNumber,
          isDevelopment: true,
        },
      };
    }
    
    // Production Mode - Real Firebase Phone Auth
    console.log('🚀 PRODUCTION MODE - Sending real SMS...');
    const confirmation = await auth.signInWithPhoneNumber(phoneNumber);
    
    console.log('✅ SMS sent successfully to', phoneNumber);
    console.log('📨 Verification ID:', confirmation.verificationId);
    
    return {
      success: true,
      confirmation,
    };
  } catch (error) {
    console.error('❌ SMS Error:', error.code, error.message);
    
    let userMessage = '';
    
    switch (error.code) {
      case 'auth/invalid-phone-number':
        userMessage = 'Invalid phone number. Please use format: +234XXXXXXXXXX';
        break;
        
      case 'auth/missing-phone-number':
        userMessage = 'Please enter a phone number.';
        break;
        
      case 'auth/quota-exceeded':
        userMessage = 'SMS quota exceeded. Please try again later or contact support.';
        console.error('🚨 QUOTA EXCEEDED - Check Firebase billing');
        break;
        
      case 'auth/too-many-requests':
        userMessage = 'Too many attempts. Please wait a few minutes and try again.';
        break;
        
      case 'auth/operation-not-allowed':
        userMessage = 'Phone authentication not enabled. Contact support.';
        console.error('🚨 Phone auth not enabled in Firebase Console');
        break;
        
      case 'auth/app-not-authorized':
        userMessage = 'App not authorized. Please update to the latest version.';
        console.error('🚨 SHA-256 not added to Firebase or package name mismatch');
        break;
        
      case 'auth/missing-app-credential':
      case 'auth/invalid-app-credential':
        userMessage = 'App verification failed. This feature requires a production build.';
        console.error('🚨 Missing reCAPTCHA or App Check. This happens in Expo Go.');
        console.error('💡 Build production APK with: eas build --platform android');
        console.error('💡 Or set EXPO_PUBLIC_USE_DEV_AUTH=true in .env for development');
        
        // Auto-fallback to dev mode if in __DEV__ environment
        if (__DEV__) {
          console.log('⚠️ Auto-falling back to development mode');
          return {
            success: true,
            confirmation: {
              verificationId: 'dev_fallback_' + Date.now(),
              phoneNumber: phoneNumber,
              isDevelopment: true,
            },
          };
        }
        break;
        
      default:
        userMessage = error.message || 'An error occurred. Please try again.';
    }
    
    return {
      success: false,
      error: userMessage,
      errorCode: error.code,
    };
  }
};

/**
 * Verify SMS code
 */
export const verifyPhoneCode = async (confirmation, code) => {
  try {
    console.log('🔐 Verifying SMS code...');
    
    if (!code || code.length !== 6) {
      return {
        success: false,
        error: 'Please enter a valid 6-digit code.',
      };
    }
    
    // Development mode check
    if (confirmation.isDevelopment) {
      console.log('🔧 DEVELOPMENT MODE - Verifying code:', code);
      
      // Accept 123456 or any 6-digit code in dev mode
      if (code === '123456' || code.length === 6) {
        console.log('✅ Mock verification successful!');
        
        // Sign in anonymously to trigger auth state
        try {
          // Store phone number globally for AuthContext
          global.devPhoneNumber = confirmation.phoneNumber;
          
          const userCredential = await auth.signInAnonymously();
          console.log('✅ Signed in anonymously for development');
          console.log('👤 Dev User UID:', userCredential.user.uid);
          console.log('📱 Stored dev phone:', confirmation.phoneNumber);
          
          return {
            success: true,
            user: {
              ...userCredential.user,
              phoneNumber: confirmation.phoneNumber,
              isDevelopment: true,
            },
          };
        } catch (error) {
          console.error('❌ Anonymous sign-in error:', error);
          return {
            success: false,
            error: 'Development sign-in failed. Enable Anonymous auth in Firebase.',
          };
        }
      } else {
        return {
          success: false,
          error: 'Invalid code. Use 123456 for development.',
        };
      }
    }
    
    // Production verification - Real Firebase Phone Auth
    console.log('🚀 PRODUCTION MODE - Verifying real OTP...');
    const userCredential = await confirmation.confirm(code);
    
    console.log('✅ Phone verified successfully!');
    console.log('👤 User ID:', userCredential.user.uid);
    console.log('📱 Phone:', userCredential.user.phoneNumber);
    
    return {
      success: true,
      user: userCredential.user,
    };
  } catch (error) {
    console.error('❌ Verification Error:', error.code, error.message);
    
    let errorMessage = 'Verification failed.';
    
    switch (error.code) {
      case 'auth/invalid-verification-code':
        errorMessage = 'Invalid code. Please check and try again.';
        break;
        
      case 'auth/code-expired':
        errorMessage = 'Code expired. Please request a new code.';
        break;
        
      case 'auth/session-expired':
        errorMessage = 'Session expired. Please start over.';
        break;
        
      default:
        errorMessage = 'Invalid code. Please try again.';
    }
    
    return {
      success: false,
      error: errorMessage,
      errorCode: error.code,
    };
  }
};

/**
 * Get current authenticated user
 */
export const getCurrentUser = () => {
  return auth.currentUser;
};

/**
 * Sign out user
 */
export const signOut = async () => {
  try {
    await auth.signOut();
    // Clear dev phone number
    global.devPhoneNumber = null;
    console.log('✅ User signed out');
    return { success: true };
  } catch (error) {
    console.error('❌ Sign out error:', error);
    return { 
      success: false, 
      error: error.message 
    };
  }
};