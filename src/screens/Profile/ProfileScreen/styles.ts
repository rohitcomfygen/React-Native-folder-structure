import { StyleSheet } from 'react-native';
import { AppDimensions, Colors } from '../../../utils';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  header: {
    alignItems: 'center',
    paddingVertical: AppDimensions.spacing.xl,
    backgroundColor: Colors.primary,
  },

  avatarContainer: {
    position: 'relative',
    marginBottom: AppDimensions.spacing.md,
  },

  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: Colors.white,
  },

  avatarOverlay: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: Colors.white,
    borderRadius: 15,
    paddingHorizontal: AppDimensions.spacing.sm,
    paddingVertical: AppDimensions.spacing.xs,
  },

  avatarOverlayText: {
    fontSize: AppDimensions.fontSize.xs,
    color: Colors.primary,
    fontWeight: '600',
  },

  userName: {
    fontSize: AppDimensions.fontSize.xl,
    fontWeight: 'bold',
    color: Colors.white,
    marginBottom: AppDimensions.spacing.xs,
  },

  userEmail: {
    fontSize: AppDimensions.fontSize.md,
    color: Colors.white,
    opacity: 0.8,
  },

  content: {
    padding: AppDimensions.spacing.lg,
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: AppDimensions.spacing.md,
  },

  sectionTitle: {
    fontSize: AppDimensions.fontSize.lg,
    fontWeight: '600',
    color: Colors.textPrimary,
  },

  editButton: {
    fontSize: AppDimensions.fontSize.md,
    color: Colors.primary,
    fontWeight: '600',
  },

  editActions: {
    flexDirection: 'row',
  },

  cancelButton: {
    fontSize: AppDimensions.fontSize.md,
    color: Colors.textSecondary,
    fontWeight: '600',
    marginRight: AppDimensions.spacing.md,
  },

  saveButtonContainer: {
    backgroundColor: Colors.primary,
    paddingHorizontal: AppDimensions.spacing.md,
    paddingVertical: AppDimensions.spacing.xs,
    borderRadius: AppDimensions.borderRadius.sm,
  },

  saveButton: {
    fontSize: AppDimensions.fontSize.md,
    color: Colors.white,
    fontWeight: '600',
  },

  form: {
    marginBottom: AppDimensions.spacing.xl,
  },

  nameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  nameInput: {
    flex: 1,
    marginRight: AppDimensions.spacing.sm,
  },

  settingsSection: {
    marginTop: AppDimensions.spacing.lg,
  },

  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    padding: AppDimensions.spacing.lg,
    marginBottom: AppDimensions.spacing.sm,
    borderRadius: AppDimensions.borderRadius.md,
  },

  settingText: {
    fontSize: AppDimensions.fontSize.md,
    color: Colors.textPrimary,
  },

  settingArrow: {
    fontSize: AppDimensions.fontSize.lg,
    color: Colors.primary,
    fontWeight: 'bold',
  },
});
