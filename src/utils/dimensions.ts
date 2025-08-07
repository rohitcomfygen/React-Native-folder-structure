import { Dimensions, Platform, StatusBar } from 'react-native';

const { width, height } = Dimensions.get('window');

export const AppDimensions = {
  // Screen Dimensions
  screenWidth: width,
  screenHeight: height,

  // Safe Area
  statusBarHeight: Platform.OS === 'ios' ? 44 : StatusBar.currentHeight || 0,
  headerHeight: Platform.OS === 'ios' ? 88 : 56,
  tabBarHeight: Platform.OS === 'ios' ? 83 : 56,

  // Spacing
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },

  // Border Radius
  borderRadius: {
    sm: 4,
    md: 8,
    lg: 12,
    xl: 16,
    xxl: 24,
    round: 50,
  },

  // Font Sizes
  fontSize: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 20,
    xxl: 24,
    xxxl: 32,
  },

  // Icon Sizes
  iconSize: {
    xs: 16,
    sm: 20,
    md: 24,
    lg: 28,
    xl: 32,
  },
};
