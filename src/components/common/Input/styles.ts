import { StyleSheet } from 'react-native';
import { AppDimensions, Colors } from '../../../utils';
// import { Colors, AppDimensions } from '../../../utils/constants';

export const styles = StyleSheet.create({
  container: {
    marginBottom: AppDimensions.spacing.md,
  },

  label: {
    fontSize: AppDimensions.fontSize.sm,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: AppDimensions.spacing.xs,
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: AppDimensions.borderRadius.md,
    backgroundColor: Colors.white,
    minHeight: 44,
  },

  inputFocused: {
    borderColor: Colors.primary,
    borderWidth: 2,
  },

  inputError: {
    borderColor: Colors.error,
  },

  inputDisabled: {
    backgroundColor: Colors.lightGray,
    opacity: 0.6,
  },

  input: {
    flex: 1,
    fontSize: AppDimensions.fontSize.md,
    color: Colors.textPrimary,
    paddingHorizontal: AppDimensions.spacing.md,
    paddingVertical: AppDimensions.spacing.sm,
  },

  multilineInput: {
    minHeight: 80,
    textAlignVertical: 'top',
    paddingTop: AppDimensions.spacing.md,
  },

  leftIcon: {
    paddingLeft: AppDimensions.spacing.md,
    paddingRight: AppDimensions.spacing.xs,
  },

  rightIcon: {
    paddingRight: AppDimensions.spacing.md,
    paddingLeft: AppDimensions.spacing.xs,
  },

  errorText: {
    fontSize: AppDimensions.fontSize.xs,
    color: Colors.error,
    marginTop: AppDimensions.spacing.xs,
    marginLeft: AppDimensions.spacing.xs,
  },
});
