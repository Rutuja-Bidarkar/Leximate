import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { useAuth } from '../context/AuthContext';
import LoadingScreen from './LoadingScreen';

// Import screens
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import DashboardScreen from '../screens/DashboardScreen';
import ProgressScreen from '../screens/ProgressScreen';
import ProfileScreen from '../screens/ProfileScreen';
import LearningScreen from '../screens/LearningScreen';

// Import planet screens
import Planet1Screen from '../screens/Planet1Screen';
import Planet2Screen from '../screens/Planet2Screen';
import Planet3Screen from '../screens/Planet3Screen';
import Planet4Screen from '../screens/Planet4Screen';
import Planet5Screen from '../screens/Planet5Screen';
import Planet6Screen from '../screens/Planet6Screen';

// Import learning module screens
import PhonicsFunScreen from '../screens/PhonicsFunScreen';
import ReadingQuestScreen from '../screens/ReadingQuestScreen';
import SpellingGalaxyScreen from '../screens/SpellingGalaxyScreen';
import MemoryMissionScreen from '../screens/MemoryMissionScreen';
import ColorsScreen from '../screens/ColorsScreen';

const Stack = createStackNavigator();
const Drawer = createDrawerNavigator();

// Main app drawer navigator
const MainDrawerNavigator = () => {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#0a192f',
        },
        headerTintColor: '#ffffff',
        headerTitleStyle: {
          fontFamily: 'Arial',
          fontWeight: 'bold',
        },
        drawerStyle: {
          backgroundColor: '#112240',
        },
        drawerActiveTintColor: '#64ffda',
        drawerInactiveTintColor: '#8892b0',
        drawerLabelStyle: {
          fontFamily: 'Arial',
          fontSize: 16,
        },
      }}
    >
      <Drawer.Screen 
        name="Dashboard" 
        component={DashboardScreen}
        options={{
          title: 'Dashboard',
          drawerLabel: '🏠 Dashboard',
        }}
      />
      <Drawer.Screen 
        name="Progress" 
        component={ProgressScreen}
        options={{
          title: 'My Progress',
          drawerLabel: '📊 Progress',
        }}
      />
      <Drawer.Screen 
        name="Learning" 
        component={LearningScreen}
        options={{
          title: 'Learning Hub',
          drawerLabel: '🎓 Learning',
        }}
      />
      <Drawer.Screen 
        name="Profile" 
        component={ProfileScreen}
        options={{
          title: 'My Profile',
          drawerLabel: '👤 Profile',
        }}
      />
    </Drawer.Navigator>
  );
};

// Authentication stack navigator
const AuthStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
    </Stack.Navigator>
  );
};

// Main app stack navigator
const AppStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#0a192f',
        },
        headerTintColor: '#ffffff',
        headerTitleStyle: {
          fontFamily: 'Arial',
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen 
        name="Main" 
        component={MainDrawerNavigator}
        options={{ headerShown: false }}
      />
      
      {/* Planet Screens */}
      <Stack.Screen 
        name="Planet1Screen" 
        component={Planet1Screen}
        options={{ title: 'Mercury - Basic Phonics' }}
      />
      <Stack.Screen 
        name="Planet2Screen" 
        component={Planet2Screen}
        options={{ title: 'Venus - Word Recognition' }}
      />
      <Stack.Screen 
        name="Planet3Screen" 
        component={Planet3Screen}
        options={{ title: 'Earth - Reading Comprehension' }}
      />
      <Stack.Screen 
        name="Planet4Screen" 
        component={Planet4Screen}
        options={{ title: 'Mars - Spelling Practice' }}
      />
      <Stack.Screen 
        name="Planet5Screen" 
        component={Planet5Screen}
        options={{ title: 'Jupiter - Advanced Reading' }}
      />
      <Stack.Screen 
        name="Planet6Screen" 
        component={Planet6Screen}
        options={{ title: 'Saturn - Creative Writing' }}
      />
      
      {/* Learning Module Screens */}
      <Stack.Screen 
        name="PhonicsFunScreen" 
        component={PhonicsFunScreen}
        options={{ title: 'Phonics Fun' }}
      />
      <Stack.Screen 
        name="ReadingQuestScreen" 
        component={ReadingQuestScreen}
        options={{ title: 'Reading Quest' }}
      />
      <Stack.Screen 
        name="SpellingGalaxyScreen" 
        component={SpellingGalaxyScreen}
        options={{ title: 'Spelling Galaxy' }}
      />
      <Stack.Screen 
        name="MemoryMissionScreen" 
        component={MemoryMissionScreen}
        options={{ title: 'Memory Mission' }}
      />
      <Stack.Screen 
        name="ColorsScreen" 
        component={ColorsScreen}
        options={{ title: 'Colors' }}
      />
    </Stack.Navigator>
  );
};

// Main App Navigator
const AppNavigator = () => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <NavigationContainer>
      {isAuthenticated ? <AppStack /> : <AuthStack />}
    </NavigationContainer>
  );
};

export default AppNavigator;
