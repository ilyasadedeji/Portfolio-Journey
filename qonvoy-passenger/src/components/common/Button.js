// src/components/common/Button.js
// Reusable button component with different variants

import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  View,
} from 'react-native';
import { COLORS, SPACING, TYPOGRAPHY, BORDER_RADIUS, SHADOWS } from '../../theme';

/**
 * Button Component
 * 
 * Props:
 * - title: Button text
 * - onPress: Function to call on press
 * - variant: 'primary' | 'secondary' | 'outline' | 'text'
 * - size: 'small' | 'medium' | 'large'
 * - loading: Show loading spinner
 * - disabled: Disable button
 * - icon: Optional icon component (React element)
 * - style: Additional custom styles
 */
const Button = ({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  loading = false,
  disabled = false,
  icon = null,
  style,
  textStyle,
}) => {
  // Determine button styles based on variant
  const getButtonStyle = () => {
    const baseStyle = [styles.button];
    
    // Size styles
    if (size === 'small') baseStyle.push(styles.buttonSmall);
    if (size === 'large') baseStyle.push(styles.buttonLarge);
    
    // Variant styles
    if (variant === 'primary') baseStyle.push(styles.buttonPrimary);
    if (variant === 'secondary') baseStyle.push(styles.buttonSecondary);
    if (variant === 'outline') baseStyle.push(styles.buttonOutline);
    if (variant === 'text') baseStyle.push(styles.buttonText);
    
    // Disabled state
    if (disabled) baseStyle.push(styles.buttonDisabled);
    
    // Custom styles
    if (style) baseStyle.push(style);
    
    return baseStyle;
  };

  // Determine text styles based on variant
  const getTextStyle = () => {
    const baseStyle = [styles.buttonText];
    
    // Size styles
    if (size === 'small') baseStyle.push(styles.textSmall);
    if (size === 'large') baseStyle.push(styles.textLarge);
    
    // Variant styles
    if (variant === 'primary') baseStyle.push(styles.textPrimary);
    if (variant === 'secondary') baseStyle.push(styles.textSecondary);
    if (variant === 'outline') baseStyle.push(styles.textOutline);
    if (variant === 'text') baseStyle.push(styles.textOnly);
    
    // Disabled state
    if (disabled) baseStyle.push(styles.textDisabled);
    
    // Custom styles
    if (textStyle) baseStyle.push(textStyle);
    
    return baseStyle;
  };

  return (
    <TouchableOpacity
      style={getButtonStyle()}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.7}
    >
      {loading ? (
        <ActivityIndicator
          color={variant === 'primary' ? COLORS.white : COLORS.primary}
        />
      ) : (
        <View style={styles.content}>
          {icon && <View style={styles.iconContainer}>{icon}</View>}
          <Text style={getTextStyle()}>{title}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: BORDER_RADIUS.md,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    minHeight: 50,
  },
  
  // Size variants
  buttonSmall: {
    minHeight: 40,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
  },
  buttonLarge: {
    minHeight: 56,
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.lg,
  },
  
  // Style variants
  buttonPrimary: {
    backgroundColor: COLORS.primary,
    ...SHADOWS.small,
  },
  buttonSecondary: {
    backgroundColor: COLORS.accent,
    ...SHADOWS.small,
  },
  buttonOutline: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  buttonText: {
    backgroundColor: 'transparent',
  },
  
  // Disabled state
  buttonDisabled: {
    backgroundColor: COLORS.border,
    opacity: 0.5,
  },
  
  // Text styles
  buttonText: {
    fontSize: TYPOGRAPHY.sizes.md,
    fontWeight: TYPOGRAPHY.weights.semibold,
  },
  textSmall: {
    fontSize: TYPOGRAPHY.sizes.sm,
  },
  textLarge: {
    fontSize: TYPOGRAPHY.sizes.lg,
  },
  textPrimary: {
    color: COLORS.white,
  },
  textSecondary: {
    color: COLORS.primary,
  },
  textOutline: {
    color: COLORS.primary,
  },
  textOnly: {
    color: COLORS.primary,
  },
  textDisabled: {
    color: COLORS.textDisabled,
  },
  
  // Content layout (for icon + text)
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconContainer: {
    marginRight: SPACING.sm,
  },
});

export default Button;