import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import ProjectsScreen from './screens/ProjectsScreen';
import TasksScreen from './screens/TasksScreen';
import { SelectedProjectProvider } from './context/SelectedProjectContext';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function ProjectsStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="ProjectsHome" component={ProjectsScreen} options={{ title: 'Projects' }} />
      <Stack.Screen name="Tasks" component={TasksScreen} options={{ title: 'Tasks' }} />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <SelectedProjectProvider>
        <NavigationContainer>
          <Tab.Navigator>
            <Tab.Screen name="Projects" component={ProjectsStack} options={{ headerShown: false }} />
          </Tab.Navigator>
        </NavigationContainer>
        <StatusBar style="auto" />
      </SelectedProjectProvider>
    </SafeAreaProvider>
  );
}

