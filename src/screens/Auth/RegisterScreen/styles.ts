import { StyleSheet } from 'react-native';
import { AppDimensions, Colors } from '../../../utils';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: AppDimensions.spacing.lg,
  },

  header: {
    alignItems: 'center',
    marginTop: AppDimensions.spacing.xxl * 1.5,
    marginBottom: AppDimensions.spacing.xl,
  },

  title: {
    fontSize: AppDimensions.fontSize.xxxl,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    marginBottom: AppDimensions.spacing.sm,
  },

  subtitle: {
    fontSize: AppDimensions.fontSize.md,
    color: Colors.textSecondary,
    textAlign: 'center',
  },

  form: {
    flex: 1,
  },

  nameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  nameInput: {
    flex: 1,
    marginRight: AppDimensions.spacing.sm,
  },

  registerButton: {
    marginTop: AppDimensions.spacing.xl,
  },

  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: AppDimensions.spacing.xl,
  },

  footerText: {
    fontSize: AppDimensions.fontSize.md,
    color: Colors.textSecondary,
  },

  signInText: {
    fontSize: AppDimensions.fontSize.md,
    color: Colors.primary,
    fontWeight: '600',
  },

  showHideText: {
    fontSize: AppDimensions.fontSize.sm,
    color: Colors.primary,
    fontWeight: '600',
  },
});
