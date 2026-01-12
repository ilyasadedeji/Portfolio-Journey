import { BorderRadius } from './borderRadius';
import { Colors } from './colors';
import { Shadows } from './shadows';
import { Spacing } from './spacing';
import { Typography } from './typography';

// src/constants/index.ts (Main export)
export { Colors } from './colors';
export { Typography } from './typography';
export { Spacing } from './spacing';
export { Shadows } from './shadows';
export { BorderRadius } from './borderRadius';
export { Config } from './config';
export { Images } from './images';

// Theme object for easy access
export const Theme = {
  colors: Colors,
  typography: Typography,
  spacing: Spacing,
  shadows: Shadows,
  borderRadius: BorderRadius,
} as const;