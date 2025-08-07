// AuthNavigator.tsx
import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { authScreens } from '.';
// import { authScreens } from './authScreens'; // adjust path as needed

const Stack = createStackNavigator();

export const AuthNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName="Login"
      screenOptions={{
        headerShown: false,
        cardStyle: { backgroundColor: '#FFFFFF' },
      }}
    >
      {authScreens.map(
        (
          screen: any, // <= yha bdlab hua h!
        ) => (
          <Stack.Screen
            key={screen.name}
            name={screen.name}
            component={screen.component}
          />
        ),
      )}
    </Stack.Navigator>
  );
};
