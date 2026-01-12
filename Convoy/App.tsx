// App.tsx (Root of the project)
/**
 * Convoy - Premium Private Transport App
 * "Move like a CEO"
 * 
 * @format
 */

import React, { useEffect } from 'react';
import { LogBox, Platform } from 'react-native';
import { Provider } from 'react-redux';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { store } from './src/store';
import { RootNavigator } from './src/navigation';

// Ignore specific warnings (optional)
LogBox.ignoreLogs([
  'Non-serializable values were found in the navigation state',
  'Require cycle:',
]);

const App: React.FC = () => {
  useEffect(() => {
    // Any app-level initialization can go here
    console.log('🚗 Convoy App Started - Move like a CEO!');
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Provider store={store}>
        <RootNavigator />
      </Provider>
    </GestureHandlerRootView>
  );
};

export default App;