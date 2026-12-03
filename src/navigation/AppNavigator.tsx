import React from 'react';

import { createNativeStackNavigator } from '@react-navigation/native-stack';

import UsersScreen from '../screens/UserScreen';
import UserDetailsScreen from '../screens/UserDetailsScreen';

import { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName="Users"
      screenOptions={{
        headerStyle: {
          backgroundColor: '#FFFFFF',
        },
        headerTintColor: '#222222',
        headerTitleStyle: {
          fontWeight: '600',
        },
        headerShadowVisible: false,
      }}
    >
      <Stack.Screen
        name="Users"
        component={UsersScreen}
        options={{
          title: 'Users',
        }}
      />

      <Stack.Screen
        name="UserDetails"
        component={UserDetailsScreen}
        options={{
          title: 'User Details',
        }}
      />
    </Stack.Navigator>
  );
};

export default AppNavigator;
