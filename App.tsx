import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {Provider} from 'react-redux';

import DrawerNavigator from './navigation/DrawerNavigator';
import {ThemeProvider} from './context/ThemeContext';
import {store} from './store/store';

function App() {
  return (
    <Provider store={store}>
      <ThemeProvider>
        <NavigationContainer>
          <DrawerNavigator />
        </NavigationContainer>
      </ThemeProvider>
    </Provider>
  );
}

export default App;