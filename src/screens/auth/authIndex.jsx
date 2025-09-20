import React, {memo} from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
const {Navigator, Screen} = createNativeStackNavigator();

import LoginPage from './login';
import RegisterPage from './register';
import ForgotPassScreen from './forgotPassword/ForgotPassScreen';
import {useColorScheme} from 'react-native';

export default memo(function Auth() {
  const isDarkMode = useColorScheme() === 'dark';
  return (
    <Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: isDarkMode ? '#252525' : '#fff',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}>
      <Screen
        name="loginPage"
        component={LoginPage}
        options={{headerShown: false}}
      />
      <Screen
        name="registerPage"
        component={RegisterPage}
        options={{headerShown: false}}
      />
      <Screen
        name="ForgotPassScreen"
        component={ForgotPassScreen}
        options={{headerShown: false}}
      />
    </Navigator>
  );
});
