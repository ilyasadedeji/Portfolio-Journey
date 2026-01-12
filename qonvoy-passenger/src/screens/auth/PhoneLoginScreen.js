// src/screens/auth/PhoneLoginScreen.js
// Phone number input screen for authentication

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from 'react-native';
import PhoneInput from 'react-native-international-phone-number';
import { COLORS, TYPOGRAPHY, SPACING } from '../../theme';
import Button from '../../components/common/Button';
import { sendPhoneVerification } from '../../services/firebase/auth';

// Store confirmation globally to avoid navigation serialization warning
let verificationConfirmation = null;

const PhoneLoginScreen = ({ navigation }) => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [loading, setLoading] = useState(false);

  /**
   * Handle phone number submission
   * Validates and sends OTP to the phone number
   */
  const handleContinue = async () => {
    // Validate phone number
    if (!phoneNumber || phoneNumber.length < 10) {
      Alert.alert('Invalid Phone Number', 'Please enter a valid phone number.');
      return;
    }

    setLoading(true);

    try {
      // Format phone number with country code
      const countryCode = selectedCountry?.callingCode || '234'; // Default to Nigeria
      const formattedPhone = `+${countryCode}${phoneNumber.replace(/^0+/, '')}`; // Remove leading zeros
      
      // Send verification code via Firebase
      const result = await sendPhoneVerification(formattedPhone);

      if (result.success) {
        // Store confirmation globally instead of passing it in params
        verificationConfirmation = result.confirmation;
        
        // Navigate to OTP verification screen
        // Only pass serializable data
        navigation.navigate('OTPVerification', {
          phoneNumber: formattedPhone,
          verificationId: result.confirmation.verificationId,
        });
      } else {
        Alert.alert('Error', result.error);
      }
    } catch (error) {
      console.error('Phone login error:', error);
      Alert.alert('Error', 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  /**
   * Handle phone number change
   */
  const handlePhoneNumberChange = (phone) => {
    // Remove any non-digit characters
    const cleanedPhone = phone.replace(/\D/g, '');
    setPhoneNumber(cleanedPhone);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.logo}>QONVOY</Text>
          <Text style={styles.tagline}>Move like a CEO</Text>
        </View>

        {/* Content */}
        <View style={styles.content}>
          <Text style={styles.title}>Enter Your Phone Number</Text>
          <Text style={styles.subtitle}>
            We'll send you a verification code to confirm your number
          </Text>

          {/* Phone Number Input */}
          <View style={styles.phoneInputContainer}>
            <PhoneInput
              value={phoneNumber}
              onChangePhoneNumber={handlePhoneNumberChange}
              selectedCountry={selectedCountry}
              onChangeSelectedCountry={setSelectedCountry}
              defaultCountry="NG"
              placeholder="Phone Number"
              modalHeight="50%"
              phoneInputStyles={{
                container: {
                  backgroundColor: '#FFFFFF',
                  borderWidth: 1,
                  borderColor: '#E0E0E0',
                  borderRadius: 8,
                  height: 60,
                },
                flagContainer: {
                  borderTopLeftRadius: 8,
                  borderBottomLeftRadius: 8,
                  backgroundColor: '#FFFFFF',
                  justifyContent: 'center',
                },
                flag: {},
                caret: {
                  color: '#000000', // Black cursor - visible on white
                  fontSize: 16,
                },
                divider: {
                  backgroundColor: '#E0E0E0',
                },
                callingCode: {
                  fontSize: TYPOGRAPHY.sizes.md,
                  fontWeight: TYPOGRAPHY.weights.medium,
                  color: '#000000', // Black text - visible on white
                },
                input: {
                  color: '#000000', // Black text - THIS IS WHAT YOU TYPE
                  fontSize: TYPOGRAPHY.sizes.md,
                  backgroundColor: '#FFFFFF',
                },
              }}
              modalStyles={{
                modal: {
                  backgroundColor: COLORS.white,
                },
                backdrop: {},
                divider: {
                  backgroundColor: COLORS.border,
                },
                countriesListContainer: {
                  backgroundColor: COLORS.white,
                },
                searchInput: {
                  borderColor: COLORS.border,
                  color: '#000000', // Black text in search
                },
                countryButton: {
                  borderBottomWidth: 0,
                },
                dialCode: {
                  color: '#000000', // Black dial code
                },
                countryName: {
                  color: '#000000', // Black country name
                },
              }}
            />
          </View>

          {/* Info text */}
          <Text style={styles.infoText}>
            Standard SMS rates may apply. We'll never share your phone number.
          </Text>
        </View>

        {/* Bottom button */}
        <View style={styles.buttonContainer}>
          <Button
            title="Continue"
            onPress={handleContinue}
            loading={loading}
            disabled={!phoneNumber || phoneNumber.length < 10}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

// Export the confirmation getter for OTPVerificationScreen
export const getVerificationConfirmation = () => verificationConfirmation;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: SPACING.xl,
  },
  header: {
    alignItems: 'center',
    marginTop: 60,
    marginBottom: SPACING.xl,
  },
  logo: {
    fontSize: TYPOGRAPHY.sizes.xxxl,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.primary,
    letterSpacing: 2,
  },
  tagline: {
    fontSize: TYPOGRAPHY.sizes.sm,
    color: COLORS.accent,
    marginTop: SPACING.xs,
    fontWeight: TYPOGRAPHY.weights.medium,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: TYPOGRAPHY.sizes.xl,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
  },
  subtitle: {
    fontSize: TYPOGRAPHY.sizes.md,
    color: COLORS.textSecondary,
    marginBottom: SPACING.xl,
    lineHeight: 22,
  },
  phoneInputContainer: {
    marginBottom: SPACING.md,
  },
  infoText: {
    fontSize: TYPOGRAPHY.sizes.sm,
    color: COLORS.textSecondary,
    lineHeight: 20,
  },
  buttonContainer: {
    paddingVertical: SPACING.lg,
  },
});

export default PhoneLoginScreen;