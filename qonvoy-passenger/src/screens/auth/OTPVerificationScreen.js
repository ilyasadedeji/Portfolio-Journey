// src/screens/auth/OTPVerificationScreen.js
// OTP verification screen

import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { COLORS, TYPOGRAPHY, SPACING, BORDER_RADIUS } from '../../theme';
import Button from '../../components/common/Button';
import { verifyPhoneCode, sendPhoneVerification } from '../../services/firebase/auth';
import { getVerificationConfirmation } from './PhoneLoginScreen';

const OTPVerificationScreen = ({ route, navigation }) => {
  const { phoneNumber, verificationId } = route.params;
  
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [timer, setTimer] = useState(60);
  const [canResend, setCanResend] = useState(false);
  
  const inputRefs = useRef([]);
  
  // Store confirmation locally when resending
  const [localConfirmation, setLocalConfirmation] = useState(null);

  // Countdown timer for resend
  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    } else {
      setCanResend(true);
    }
  }, [timer]);

  /**
   * Handle OTP input change
   * Automatically focuses next input
   */
  const handleCodeChange = (text, index) => {
    // Only allow numbers
    if (text && !/^\d+$/.test(text)) return;

    const newCode = [...code];
    newCode[index] = text;
    setCode(newCode);

    // Auto-focus next input
    if (text && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }

    // Auto-verify when all 6 digits entered
    if (text && index === 5 && newCode.every((digit) => digit)) {
      handleVerify(newCode.join(''));
    }
  };

  /**
   * Handle backspace
   * Focuses previous input
   */
  const handleKeyPress = (e, index) => {
    if (e.nativeEvent.key === 'Backspace' && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  /**
   * Verify OTP code
   */
  const handleVerify = async (otp = code.join('')) => {
    if (otp.length !== 6) {
      Alert.alert('Invalid Code', 'Please enter the 6-digit code');
      return;
    }

    setLoading(true);

    try {
      // Get confirmation object from PhoneLoginScreen or use local one (if resent)
      const confirmation = localConfirmation || getVerificationConfirmation();
      
      if (!confirmation) {
        Alert.alert('Error', 'Verification session expired. Please try again.');
        navigation.goBack();
        return;
      }

      const result = await verifyPhoneCode(confirmation, otp);

      if (result.success) {
        console.log('✅ Phone verified successfully!');
        // User successfully authenticated
        // Navigation to home screen will be handled by AuthContext
        // which detects the auth state change
        Alert.alert(
          'Success',
          'Phone number verified successfully!',
          [{ text: 'OK' }]
        );
      } else {
        Alert.alert('Verification Failed', result.error);
        // Clear code inputs
        setCode(['', '', '', '', '', '']);
        inputRefs.current[0]?.focus();
      }
    } catch (error) {
      console.error('OTP verification error:', error);
      Alert.alert('Error', 'Something went wrong. Please try again.');
      // Clear code inputs
      setCode(['', '', '', '', '', '']);
      inputRefs.current[0]?.focus();
    } finally {
      setLoading(false);
    }
  };

  /**
   * Resend OTP
   */
  const handleResend = async () => {
    if (!canResend) return;

    setResending(true);

    try {
      const result = await sendPhoneVerification(phoneNumber);

      if (result.success) {
        // Store new confirmation locally
        setLocalConfirmation(result.confirmation);
        
        // Reset timer
        setTimer(60);
        setCanResend(false);
        
        // Clear code inputs
        setCode(['', '', '', '', '', '']);
        inputRefs.current[0]?.focus();
        
        Alert.alert('Code Sent', 'A new verification code has been sent to your phone.');
      } else {
        Alert.alert('Error', result.error);
      }
    } catch (error) {
      console.error('Resend error:', error);
      Alert.alert('Error', 'Failed to resend code. Please try again.');
    } finally {
      setResending(false);
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
      </View>

      {/* Content */}
      <View style={styles.content}>
        <Text style={styles.title}>Enter Verification Code</Text>
        <Text style={styles.subtitle}>
          We sent a 6-digit code to {phoneNumber}
        </Text>

        {/* OTP Input boxes */}
        <View style={styles.codeContainer}>
          {code.map((digit, index) => (
            <TextInput
              key={index}
              ref={(ref) => (inputRefs.current[index] = ref)}
              style={[
                styles.codeInput,
                digit && styles.codeInputFilled,
              ]}
              value={digit}
              onChangeText={(text) => handleCodeChange(text, index)}
              onKeyPress={(e) => handleKeyPress(e, index)}
              keyboardType="number-pad"
              maxLength={1}
              selectTextOnFocus
              editable={!loading}
              autoFocus={index === 0}
              placeholderTextColor="#CCCCCC"
            />
          ))}
        </View>

        {/* Resend section */}
        <View style={styles.resendContainer}>
          {canResend ? (
            <TouchableOpacity onPress={handleResend} disabled={resending}>
              {resending ? (
                <ActivityIndicator size="small" color={COLORS.primary} />
              ) : (
                <Text style={styles.resendText}>Resend Code</Text>
              )}
            </TouchableOpacity>
          ) : (
            <Text style={styles.timerText}>
              Resend code in {timer}s
            </Text>
          )}
        </View>

        {/* Verify button */}
        <Button
          title="Verify"
          onPress={() => handleVerify()}
          loading={loading}
          disabled={code.some((digit) => !digit)}
          style={styles.button}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  header: {
    paddingHorizontal: SPACING.lg,
    paddingTop: 50,
    paddingBottom: SPACING.md,
  },
  backButton: {
    padding: SPACING.sm,
  },
  backText: {
    fontSize: TYPOGRAPHY.sizes.md,
    color: COLORS.primary,
    fontWeight: TYPOGRAPHY.weights.semibold,
  },
  content: {
    flex: 1,
    paddingHorizontal: SPACING.xl,
  },
  title: {
    fontSize: TYPOGRAPHY.sizes.xl,
    fontWeight: TYPOGRAPHY.weights.bold,
    color: '#000000', // Changed to black for visibility on white
    marginBottom: SPACING.sm,
  },
  subtitle: {
    fontSize: TYPOGRAPHY.sizes.md,
    color: '#666666', // Changed to gray for visibility on white
    marginBottom: SPACING.xl,
    lineHeight: 22,
  },
  codeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SPACING.lg,
  },
  codeInput: {
    width: 50,
    height: 60,
    borderWidth: 2,
    borderColor: '#E0E0E0',
    borderRadius: BORDER_RADIUS.md,
    fontSize: TYPOGRAPHY.sizes.xl,
    fontWeight: TYPOGRAPHY.weights.bold,
    textAlign: 'center',
    color: '#000000', // BLACK TEXT - THIS IS WHAT YOU TYPE
    backgroundColor: '#FFFFFF',
  },
  codeInputFilled: {
    borderColor: COLORS.primary,
    backgroundColor: '#FFFFFF',
  },
  resendContainer: {
    alignItems: 'center',
    marginBottom: SPACING.xl,
  },
  resendText: {
    fontSize: TYPOGRAPHY.sizes.md,
    color: COLORS.primary,
    fontWeight: TYPOGRAPHY.weights.semibold,
  },
  timerText: {
    fontSize: TYPOGRAPHY.sizes.md,
    color: '#666666',
  },
  button: {
    marginTop: SPACING.lg,
  },
});

export default OTPVerificationScreen;