import React from 'react';

import Toast from 'react-native-toast-message';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {QueryClient, QueryClientProvider} from '@tanstack/react-query';

import authIndex from './src/screens/auth/authIndex';

const Stack = createNativeStackNavigator();

function Navigation(): React.JSX.Element {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{headerShown: false}}>
        <Stack.Screen name="authIndex" component={authIndex} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

function App(): React.JSX.Element {
  return (
    <QueryClientProvider client={new QueryClient()}>
      <Navigation />
      <Toast />
    </QueryClientProvider>
  );
}

export default App;
