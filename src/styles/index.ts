import { StyleSheet } from 'react-native';

// Color palette - Original, better-looking colors
export const colors = {
  // Primary colors
  primary: '#007AFF',
  primaryDark: '#0056CC',
  primaryLight: '#4DA3FF',
  
  // Secondary colors
  secondary: '#34C759',
  secondaryDark: '#28A745',
  secondaryLight: '#6DD580',
  
  // Semantic colors
  success: '#34C759',
  warning: '#FF9500',
  error: '#FF4444',
  info: '#007AFF',
  
  // Neutral colors - Original, better grays
  white: '#FFFFFF',
  black: '#000000',
  gray50: '#F9FAFB',
  gray100: '#F3F4F6',
  gray200: '#E5E7EB',
  gray300: '#D1D5DB',
  gray400: '#9CA3AF',
  gray500: '#6B7280',
  gray600: '#4B5563',
  gray700: '#374151',
  gray800: '#1F2937',
  gray900: '#111827',
  
  // Background colors
  background: '#F5F5F5',
  surface: '#FFFFFF',
  card: '#FFFFFF',
  
  // Text colors
  text: '#000000',
  textSecondary: '#666666',
  textTertiary: '#999999',
  textInverse: '#FFFFFF',
};

// Typography scale - Original, better sizing
export const typography = {
  // Font sizes
  xs: 12,
  sm: 14,
  base: 16,
  lg: 18,
  xl: 20,
  '2xl': 24,
  '3xl': 28,
  '4xl': 32,
  
  // Font weights
  normal: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
  
  // Line heights
  tight: 1.25,
  lineHeight: 1.5,
  relaxed: 1.75,
};

// Spacing scale - Original, better spacing
export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 20,
  xl: 24,
  '2xl': 32,
  '3xl': 48,
  '4xl': 64,
};

// Border radius - Original, better radius
export const borderRadius = {
  none: 0,
  sm: 4,
  base: 8,
  lg: 12,
  xl: 16,
  '2xl': 24,
  full: 9999,
};

// Shadows - Original, better shadows
export const shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  base: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 6.27,
    elevation: 8,
  },
};

// Common component styles - Original, better-looking styles
export const commonStyles = StyleSheet.create({
  // Layout
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  
  // Headers - Original, better header
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.lg,
    paddingTop: 60,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray200,
  },
  
  headerTitle: {
    fontSize: typography['2xl'],
    fontWeight: typography.bold,
    color: colors.text,
  },
  
  // Cards - Original, better cards
  card: {
    backgroundColor: colors.white,
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
    marginBottom: spacing.lg,
    ...shadows.base,
  },
  
  // Buttons - Original, better buttons
  button: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: borderRadius.base,
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  buttonPrimary: {
    backgroundColor: colors.primary,
  },
  
  buttonSecondary: {
    backgroundColor: colors.secondary,
  },
  
  buttonOutline: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: colors.primary,
  },
  
  buttonText: {
    fontSize: typography.base,
    fontWeight: typography.semibold,
    color: colors.white,
  },
  
  buttonTextOutline: {
    color: colors.primary,
  },
  
  // Inputs - Original, better inputs
  input: {
    height: 50,
    borderColor: colors.gray300,
    borderWidth: 1,
    borderRadius: borderRadius.base,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.white,
    fontSize: typography.base,
  },
  
  inputLabel: {
    fontSize: typography.base,
    fontWeight: typography.semibold,
    color: colors.text,
    marginBottom: spacing.sm,
  },
  
  // Text - Original, better text
  title: {
    fontSize: typography['3xl'],
    fontWeight: typography.bold,
    color: colors.text,
    marginBottom: spacing.sm,
  },
  
  subtitle: {
    fontSize: typography.lg,
    color: colors.textSecondary,
    marginBottom: spacing.lg,
  },
  
  bodyText: {
    fontSize: typography.base,
    color: colors.text,
    lineHeight: typography.base * typography.lineHeight,
  },
  
  caption: {
    fontSize: typography.sm,
    color: colors.textTertiary,
  },
  
  // Lists - Original, better lists
  listItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray200,
  },
  
  // Stats - Original, better stats
  statCard: {
    flex: 1,
    backgroundColor: colors.white,
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
    marginHorizontal: spacing.xs,
    alignItems: 'center',
    ...shadows.base,
  },
  
  statNumber: {
    fontSize: typography['2xl'],
    fontWeight: typography.bold,
    color: colors.primary,
    marginBottom: spacing.xs,
  },
  
  statLabel: {
    fontSize: typography.sm,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  
  // Actions - Original, better actions
  actionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  
  actionButton: {
    width: '48%',
    backgroundColor: colors.primary,
    padding: spacing.md,
    borderRadius: borderRadius.base,
    marginBottom: spacing.md,
    alignItems: 'center',
  },
  
  actionButtonText: {
    color: colors.white,
    fontWeight: typography.semibold,
    fontSize: typography.sm,
  },
  
  // Settings - Original, better settings
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray200,
  },
  
  settingInfo: {
    flex: 1,
    marginRight: spacing.md,
  },
  
  settingLabel: {
    fontSize: typography.base,
    fontWeight: typography.medium,
    marginBottom: spacing.xs,
    color: colors.text,
  },
  
  settingDescription: {
    fontSize: typography.sm,
    color: colors.textSecondary,
    lineHeight: typography.sm * typography.lineHeight,
  },
});

// Utility functions for dynamic styles
export const createStyles = (customStyles: any) => StyleSheet.create(customStyles);

// Responsive helpers
export const isSmallDevice = () => {
  // Add logic to detect small devices
  return false;
};

export const responsiveSpacing = (size: keyof typeof spacing) => {
  return isSmallDevice() ? spacing[size] * 0.8 : spacing[size];
};
