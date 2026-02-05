import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { CustomNavbar } from '../components/CustomNavbar';
import { PulseDashboard } from '../screens/PulseDashboard';
import { SubmissionLogs } from '../screens/SubmissionLogs';
import { AuditHub } from '../screens/AuditHub';
import { SmartForm } from '../screens/SmartForm';
import { PlaceholderScreen } from '../screens/PlaceholderScreen';
import { Theme } from '../theme';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const TabNavigator = () => {
  return (
    <Tab.Navigator
      tabBar={(props) => <CustomNavbar {...props} />}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tab.Screen name="Pulse" component={PulseDashboard} />
      <Tab.Screen name="Map" component={PlaceholderScreen} />
      <Tab.Screen name="CentralAction" component={PlaceholderScreen} />
      <Tab.Screen name="Reports" component={AuditHub} />
      <Tab.Screen name="Config" component={PlaceholderScreen} />
    </Tab.Navigator>
  );
};

export const Navigation = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: Theme.colors.backgroundDark },
        }}
      >
        <Stack.Screen name="MainTabs" component={TabNavigator} />
        <Stack.Screen name="Ledger" component={SubmissionLogs} />
        <Stack.Screen
          name="SmartForm"
          component={SmartForm}
          options={{
            animation: 'slide_from_bottom',
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};
