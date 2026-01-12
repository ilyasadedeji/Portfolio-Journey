
// src/screens/auth/LoginScreen.tsx
import React, { useState } from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { AuthStackParamList } from '../../types';
import { Button, Input, Screen } from '../../components';
import { Colors, Typography, Spacing, Images } from '../../constants';
import { useAppDispatch } from '../../store';
import { login } from '@store/slices/authSlice';

type Props = {
  navigation: StackNavigationProp<AuthStackParamList, 'Login'>;
};

export const LoginScreen: React.FC<Props> = ({ navigation }) => {
  const dispatch = useAppDispatch();
  const [phoneNumber, setPhoneNumber] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const validatePhone = (phone: string): boolean => {
    // Nigerian phone number validation
    const phoneRegex = /^(0|\+234)[789][01]\d{8}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
  };

  const handleContinue = async () => {
    setError('');

    if (!phoneNumber) {
      setError('Please enter your phone number');
      return;
    }

    if (!validatePhone(phoneNumber)) {
      setError('Please enter a valid Nigerian phone number');
      return;
    }

    setIsLoading(true);
    try {
      await dispatch(login({ phoneNumber })).unwrap();
      navigation.navigate('OTP', { phoneNumber });
    } catch (err: any) {
      setError(err || 'Failed to send OTP');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Screen backgroundColor={Colors.white}>
      <View style={styles.container}>
        <Image source={Images.logo} style={styles.logo} resizeMode="contain" />
        
        <Text style={styles.title}>Welcome to Convoy</Text>
        <Text style={styles.subtitle}>Enter your phone number to continue</Text>

        <View style={styles.form}>
          <Input
            label="Phone Number"
            placeholder="0812 345 6789"
            keyboardType="phone-pad"
            value={phoneNumber}
            onChangeText={setPhoneNumber}
            error={error}
            maxLength={11}
          />

          <Button
            title="Continue"
            onPress={handleContinue}
            variant="primary"
            fullWidth
            isLoading={isLoading}
          />
        </View>

        <Text style={styles.terms}>
          By continuing, you agree to our{' '}
          <Text style={styles.link}>Terms of Service</Text> and{' '}
          <Text style={styles.link}>Privacy Policy</Text>
        </Text>
      </View>
    </Screen>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: Spacing['2xl'],
  },
  logo: {
    width: 150,
    height: 60,
    alignSelf: 'center',
    marginBottom: Spacing.xl,
  },
  title: {
    fontSize: Typography.fontSize['3xl'],
    fontWeight: Typography.fontWeight.bold,
    color: Colors.primary,
    textAlign: 'center',
    marginBottom: Spacing.sm,
  },
  subtitle: {
    fontSize: Typography.fontSize.base,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: Spacing['2xl'],
  },
  form: {
    marginBottom: Spacing.xl,
  },
  terms: {
    fontSize: Typography.fontSize.xs,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: Typography.lineHeight.relaxed * Typography.fontSize.xs,
  },
  link: {
    color: Colors.primary,
    fontWeight: Typography.fontWeight.semiBold,
  },
});