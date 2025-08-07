import React, { useEffect, useMemo } from 'react';
import { StatusBar, Platform } from 'react-native';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ToastProvider } from 'react-native-toast-notifications';

import { Loading } from './src/components/common';
import { Colors } from './src/utils';
import { AppNavigator } from './src/navigation/AppNavigator';
import { store, persistor } from './src/redux/store';

const App = () => {
  useEffect(() => {
    // Set status bar style
    if (Platform.OS === 'ios') {
      StatusBar.setBarStyle('dark-content', true);
    } else {
      StatusBar.setBackgroundColor(Colors.primary, true);
      StatusBar.setBarStyle('light-content', true);
    }
  }, []);

  const platform_ = useMemo(() => {
    return Platform.OS === 'ios' ? 'dark-content' : 'light-content';
  }, []);

  return (
    <Provider store={store}>
      <PersistGate
        loading={<Loading style={{}} overlay text="Loading..." />}
        persistor={persistor}
      >
        <SafeAreaProvider>
          <ToastProvider
            placement="top"
            duration={3000}
            animationType="slide-in"
            successColor="#4BB543"
            dangerColor="#FF4C4C"
            warningColor="#FFA500"
            normalColor="#333"
            offset={50}
          >
            <StatusBar backgroundColor={Colors.primary} barStyle={platform_} />
            <AppNavigator />
          </ToastProvider>
        </SafeAreaProvider>
      </PersistGate>
    </Provider>
  );
};

export default App;
