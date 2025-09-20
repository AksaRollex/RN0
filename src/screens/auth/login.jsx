import React from 'react';
import {View, Text, Image} from 'react-native';

const LoginPage = () => {
  return (
    <View>
      <View className="relative  inset-0 bg-blue-900 bg-opacity-100">
        <Image
          source={require('../../../assets/images/kos.png')}
          className="w-full -mt-10 drop-shadow-md"
        />
      </View>
      <Text className="text-2xl">Login Page</Text>
    </View>
  );
};

export default LoginPage;
