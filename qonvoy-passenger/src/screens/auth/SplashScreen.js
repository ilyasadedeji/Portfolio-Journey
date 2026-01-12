// src/screens/auth/SplashScreen.js
import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { COLORS, TYPOGRAPHY, SPACING } from '../../theme';

const SplashScreen = ({ navigation }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('Onboarding');
    }, 2000);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        <Image
          source={require('../../../assets/images/logo.png')}
          style={{ width: 200, height: 200 }}
          resizeMode="contain"
        />
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>by Qafam Technology</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.black, // Executive Black #0B0B0B
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoContainer: {
    alignItems: 'center',
  },
  tagline: {
    fontSize: TYPOGRAPHY.sizes.md,
    color: COLORS.gold, // Royal Gold #D4AF37
    marginTop: SPACING.sm,
    fontWeight: TYPOGRAPHY.weights.medium,
    letterSpacing: 1,
  },
  footer: {
    position: 'absolute',
    bottom: SPACING.xl,
  },
  footerText: {
    fontSize: TYPOGRAPHY.sizes.sm,
    color: COLORS.white,
    opacity: 0.7,
  },
});

export default SplashScreen;

/* 
 * TO REPLACE WITH YOUR LOGO:
 * 
 * 1. Add your logo to assets/images/logo.png
 * 2. Replace the logoText with:
 * 
 * <Image 
 *   source={require('../../../assets/images/logo.png')} 
 *   style={{ width: 200, height: 200 }}
 *   resizeMode="contain"
 * />
 * 
 * 3. Adjust width/height as needed for your logo
 */