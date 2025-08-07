import { StyleSheet } from 'react-native';
import { AppDimensions, Colors } from '../../../utils';
// import { Colors, AppDimensions } from '../../../utils/constants';

export const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: Colors.overlay,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },

  container: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: AppDimensions.spacing.lg,
  },

  text: {
    marginTop: AppDimensions.spacing.md,
    fontSize: AppDimensions.fontSize.md,
    color: Colors.textPrimary,
    textAlign: 'center',
  },
});
