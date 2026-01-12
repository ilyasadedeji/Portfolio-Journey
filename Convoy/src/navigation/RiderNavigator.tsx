// src/navigation/RiderNavigator.tsx
import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Ionicons';
import { RiderStackParamList, RiderTabParamList } from '../types';
import { Colors, Typography } from '../constants';

// Import screens (to be created)
import { HomeScreen } from '../screens/rider/HomeScreen';
import { RideHistoryScreen } from '@screens/rider/RideHistoryScreen';
import { ProfileScreen } from '@screens/rider/ProfileScreen';

const Stack = createStackNavigator<RiderStackParamList>();
const Tab = createBottomTabNavigator<RiderTabParamList>();

const RiderTabs: React.FC = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: string;

          switch (route.name) {
            case 'Home':
              iconName = focused ? 'home' : 'home-outline';
              break;
            case 'RideHistory':
              iconName = focused ? 'time' : 'time-outline';
              break;
            case 'Profile':
              iconName = focused ? 'person' : 'person-outline';
              break;
            default:
              iconName = 'help-outline';
          }

          return <Icon name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.gray400,
        tabBarLabelStyle: {
          fontSize: Typography.fontSize.xs,
          fontWeight: Typography.fontWeight.medium,
        },
        tabBarStyle: {
          height: 60,
          paddingBottom: 8,
          paddingTop: 8,
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen 
        name="RideHistory" 
        component={RideHistoryScreen}
        options={{ title: 'History' }}
      />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};

export const RiderNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="RiderTabs" component={RiderTabs} />
      {/* Additional screens will be added here */}
    </Stack.Navigator>
  );
};
