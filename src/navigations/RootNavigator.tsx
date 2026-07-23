import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// screens
import { Checkout, Home, Login } from '@screens';

const Stack = createNativeStackNavigator<RootStackParamList>();

const MainNavigator: React.FC = () => {
  return (
    <Stack.Navigator initialRouteName="Login" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="Home" component={Home} />
      <Stack.Screen name="Checkout" component={Checkout} />
    </Stack.Navigator>
  );
};

const RootNavigator: React.FC = () => {
  return <MainNavigator />;
};

export default RootNavigator;
