// src/theme/index.js
export const COLORS = {
  // Primary Brand Colors
  gold: '#D4AF37',           // Royal Gold - primary brand color
  softGold: '#F2D27C',       // Soft Gold - subtle highlights
  black: '#0B0B0B',          // Executive Black - main background
  charcoal: '#1A1A1A',       // Charcoal Black - cards and surfaces
  
  // Text Colors
  white: '#FFFFFF',          // Primary text on dark backgrounds
  gray: '#8C8C8C',           // Secondary text and disabled states
  
  // Status Colors (use sparingly)
  success: '#2ECC71',
  error: '#E74C3C',
  warning: '#F1C40F',
  
  // Aliases for semantic usage
  primary: '#D4AF37',        // Gold
  background: '#0B0B0B',     // Black
  surface: '#1A1A1A',        // Charcoal
  textPrimary: '#FFFFFF',
  textSecondary: '#8C8C8C',
  
  // UI Elements
  border: '#2A2A2A',
  divider: '#1F1F1F',
  shadow: '#000000',
  overlay: 'rgba(0,0,0,0.7)',
  
  // Service Tiers
  standard: '#8C8C8C',       // Gray for standard
  premium: '#D4AF37',        // Gold for premium
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const TYPOGRAPHY = {
  sizes: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 24,
    xxl: 32,
    xxxl: 40,
  },
  weights: {
    regular: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  },
};

export const BORDER_RADIUS = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  round: 999,
};

export const SHADOWS = {
  small: {
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 2,
  },
  medium: {
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 4,
  },
  large: {
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 16,
    elevation: 8,
  },
};

export const LAYOUT = {
  screenPadding: SPACING.md,
  headerHeight: 60,
  tabBarHeight: 60,
  buttonHeight: 50,
  inputHeight: 50,
};

export const ANIMATION = {
  fast: 200,
  normal: 300,
  slow: 500,
};

export default {
  COLORS,
  SPACING,
  TYPOGRAPHY,
  BORDER_RADIUS,
  SHADOWS,
  LAYOUT,
  ANIMATION,
};