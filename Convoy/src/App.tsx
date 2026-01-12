// src/App.tsx
import React from 'react';
import { Provider } from 'react-redux';
import { store } from './store';
import { RootNavigator } from './navigation';
import { StatusBar } from 'react-native';
import { Colors } from './constants';

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.white} />
      <RootNavigator />
    </Provider>
  );
};

export default App;