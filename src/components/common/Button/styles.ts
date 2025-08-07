import { StyleSheet } from 'react-native';
import { AppDimensions, Colors } from '../../../utils';
// import { Colors, AppDimensions } from '../../../utils/constants';

export const styles = StyleSheet.create({
  button: {
    borderRadius: AppDimensions.borderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },

  // Variants
  primary: {
    backgroundColor: Colors.primary,
  },
  secondary: {
    backgroundColor: Colors.secondary,
  },
  outline: {
    backgroundColor: Colors.transparent,
    borderWidth: 1,
    borderColor: Colors.primary,
  },

  // Sizes
  small: {
    paddingHorizontal: AppDimensions.spacing.md,
    paddingVertical: AppDimensions.spacing.sm,
    minHeight: 36,
  },
  medium: {
    paddingHorizontal: AppDimensions.spacing.lg,
    paddingVertical: AppDimensions.spacing.md,
    minHeight: 44,
  },
  large: {
    paddingHorizontal: AppDimensions.spacing.xl,
    paddingVertical: AppDimensions.spacing.lg,
    minHeight: 52,
  },

  // Text Styles
  text: {
    fontWeight: '600',
    textAlign: 'center',
  },
  primaryText: {
    color: Colors.white,
    fontSize: AppDimensions.fontSize.md,
  },
  secondaryText: {
    color: Colors.white,
    fontSize: AppDimensions.fontSize.md,
  },
  outlineText: {
    color: Colors.primary,
    fontSize: AppDimensions.fontSize.md,
  },
  smallText: {
    fontSize: AppDimensions.fontSize.sm,
  },
  mediumText: {
    fontSize: AppDimensions.fontSize.md,
  },
  largeText: {
    fontSize: AppDimensions.fontSize.lg,
  },

  // States
  disabled: {
    opacity: 0.6,
  },
});
