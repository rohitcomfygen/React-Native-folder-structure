import { StyleSheet } from 'react-native';
import { AppDimensions, Colors } from '../../../utils';
// import { Colors, AppDimensions } from '../../../utils/constants';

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
    marginTop: AppDimensions.spacing.xxl * 2,
    marginBottom: AppDimensions.spacing.xxl,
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

  forgotPasswordContainer: {
    alignItems: 'flex-end',
    marginTop: AppDimensions.spacing.sm,
    marginBottom: AppDimensions.spacing.xl,
    alignSelf: 'flex-end',
  },

  forgotPasswordText: {
    fontSize: AppDimensions.fontSize.sm,
    color: Colors.primary,
    // fontWeight: '600',
  },

  loginButton: {
    marginTop: AppDimensions.spacing.md,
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

  signUpText: {
    fontSize: AppDimensions.fontSize.md,
    color: Colors.primary,
    fontWeight: '600',
  },

  showHideText: {
    fontSize: AppDimensions.fontSize.sm,
    color: Colors.primary,
    // fontWeight: '600',
  },
});
