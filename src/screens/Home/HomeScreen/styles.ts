import { StyleSheet } from 'react-native';
import { AppDimensions, Colors } from '../../../utils';
// import { Colors, AppDimensions } from '../../../utils/constants';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  content: {
    padding: AppDimensions.spacing.lg,
  },

  header: {
    marginBottom: AppDimensions.spacing.xl,
  },

  welcomeText: {
    fontSize: AppDimensions.fontSize.xxl,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    marginBottom: AppDimensions.spacing.xs,
  },

  subtitle: {
    fontSize: AppDimensions.fontSize.md,
    color: Colors.textSecondary,
  },

  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: AppDimensions.spacing.xl,
  },

  statCard: {
    flex: 1,
    backgroundColor: Colors.surface,
    padding: AppDimensions.spacing.lg,
    marginHorizontal: AppDimensions.spacing.xs,
    borderRadius: AppDimensions.borderRadius.lg,
    alignItems: 'center',
    shadowColor: Colors.black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },

  statNumber: {
    fontSize: AppDimensions.fontSize.xxl,
    fontWeight: 'bold',
    color: Colors.primary,
    marginBottom: AppDimensions.spacing.xs,
  },

  statLabel: {
    fontSize: AppDimensions.fontSize.sm,
    color: Colors.textSecondary,
  },

  quickActions: {
    marginBottom: AppDimensions.spacing.xl,
  },

  sectionTitle: {
    fontSize: AppDimensions.fontSize.lg,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: AppDimensions.spacing.md,
  },

  actionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    padding: AppDimensions.spacing.lg,
    marginBottom: AppDimensions.spacing.sm,
    borderRadius: AppDimensions.borderRadius.md,
    shadowColor: Colors.black,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },

  actionText: {
    fontSize: AppDimensions.fontSize.md,
    color: Colors.textPrimary,
    fontWeight: '500',
  },

  actionArrow: {
    fontSize: AppDimensions.fontSize.lg,
    color: Colors.primary,
    fontWeight: 'bold',
  },

  bottomSection: {
    marginTop: AppDimensions.spacing.xl,
  },

  logoutButton: {
    marginTop: AppDimensions.spacing.md,
  },
});
