import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Import your screens (Create placeholder files for these dashboards!)
import AuthScreen from './AuthScreen';
import StudentDashboard from './StudentDashboard';
import CoordDashboard from './CoordDashboard';
import DeptHeadDashboard from './DeptHeadDashboard';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="Auth"
        screenOptions={{
          headerStyle: { backgroundColor: '#161b22' },
          headerTintColor: '#cda250',
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      >
        {/* Registering our Screens */}
        <Stack.Screen 
          name="Auth" 
          component={AuthScreen} 
          options={{ headerShown: false }} // Hides top bar on login screen
        />
        <Stack.Screen name="StudentDashboard" component={StudentDashboard} options={{ title: 'Student Portal' }} />
        <Stack.Screen name="CoordDashboard" component={CoordDashboard} options={{ title: 'Coordinator Portal' }} />
        <Stack.Screen name="DeptHeadDashboard" component={DeptHeadDashboard} options={{ title: 'Department Head Portal' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}