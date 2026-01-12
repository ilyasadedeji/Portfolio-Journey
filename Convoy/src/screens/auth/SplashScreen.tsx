// src/screens/auth/SplashScreen.tsx
import React, { useEffect } from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { AuthStackParamList } from '../../types';
import { Colors, Typography, Images } from '../../constants';
import { useAppDispatch } from '../../store';
import { checkAuthStatus } from '@store/slices/authSlice';

type Props = {
  navigation: StackNavigationProp<AuthStackParamList, 'Splash'>;
};

export const SplashScreen: React.FC<Props> = ({ navigation }) => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const result = await dispatch(checkAuthStatus()).unwrap();
      
      setTimeout(() => {
        if (result) {
          // User is authenticated, navigate to main app
          // This will be handled by navigation state
        } else {
          navigation.replace('Onboarding');
        }
      }, 2000);
    } catch (error) {
      setTimeout(() => {
        navigation.replace('Onboarding');
      }, 2000);
    }
  };

  return (
    <View style={styles.container}>
      <Image source={Images.logoWhite} style={styles.logo} resizeMode="contain" />
      <Text style={styles.slogan}>Move like a CEO</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.primary,
  },
  logo: {
    width: 200,
    height: 100,
    marginBottom: 16,
  },
  slogan: {
    fontSize: Typography.fontSize.lg,
    color: Colors.gold,
    fontWeight: Typography.fontWeight.medium,
  },
});