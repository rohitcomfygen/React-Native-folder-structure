import React, { useMemo } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import {
  createBottomTabNavigator,
  BottomTabNavigationOptions,
} from '@react-navigation/bottom-tabs';
import { useSelector } from 'react-redux';
import { RootState } from '../redux/store';
import { AppDimensions, Colors } from '../utils';
import { AuthNavigator } from './AuthNavigator';
import { TabScreen } from '.';

type MainStackParamList = {
  MainTabs: undefined;
};

type TabParamList = {
  Home: undefined;
  Profile: undefined;
};

const Stack = createStackNavigator<MainStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

// --- Bottom Tab Navigator ---
const TabNavigator: React.FC = () => {
  return (
    <Tab.Navigator
      screenOptions={({}): BottomTabNavigationOptions => ({
        tabBarIcon: ({}) => {
          // You can add an icon here like:
          // return <Icon name={focused ? 'home' : 'home-outline'} size={size} color={color} />;
          return null;
        },
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.textSecondary,
        tabBarStyle: {
          backgroundColor: Colors.white,
          borderTopWidth: 1,
          borderTopColor: Colors.separator,
          height: AppDimensions.tabBarHeight,
          paddingBottom: AppDimensions.spacing.sm,
          paddingTop: AppDimensions.spacing.sm,
        },
        tabBarLabelStyle: {
          fontSize: AppDimensions.fontSize.xs,
          fontWeight: '600',
        },
        headerStyle: {
          backgroundColor: Colors.primary,
        },
        headerTintColor: Colors.white,
        headerTitleStyle: {
          fontWeight: 'bold',
          fontSize: AppDimensions.fontSize.lg,
        },
      })}
    >
      {TabScreen.map((screen: any) => (
        <Tab.Screen
          key={screen.name}
          name={screen.name}
          component={screen.component}
          options={{
            title: screen.name,
            headerTitle: screen.headerTitle,
          }}
        />
      ))}
    </Tab.Navigator>
  );
};

// --- Stack Navigator (Wrapper for Tabs) ---
const MainNavigator: React.FC = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MainTabs" component={TabNavigator} />
    </Stack.Navigator>
  );
};

// --- Main App Navigator ---
export const AppNavigator: React.FC = () => {
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);
  const Navigator = useMemo(() => {
    return isAuthenticated ? <MainNavigator /> : <AuthNavigator />;
  }, [isAuthenticated]);
  return <NavigationContainer>{Navigator}</NavigationContainer>;
};
