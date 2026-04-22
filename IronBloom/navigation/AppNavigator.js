import React, { useState } from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Text } from 'react-native';

import HomeScreen from '../screens/HomeScreen';
import WorkoutLibraryScreen from '../screens/WorkoutLibraryScreen';
import WorkoutDetailScreen from '../screens/WorkoutDetailScreen';
import GoalSettingScreen from '../screens/GoalSettingScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

const colors = {
  primary: '#2D4A3E',
  background: '#FAF8F4',
  tabBar: '#FFFFFF',
  inactive: '#B0B8B4',
  border: '#E8E2D9',
};

function WorkoutStack({ myPlan, setMyPlan }) {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="WorkoutLibrary">
        {(props) => <WorkoutLibraryScreen {...props} myPlan={myPlan} setMyPlan={setMyPlan} />}
      </Stack.Screen>
      <Stack.Screen name="WorkoutDetail" component={WorkoutDetailScreen} />
    </Stack.Navigator>
  );
}

export default function AppNavigator() {
  // Shared playlist state — lives here so both Home and Library can access it
  const [myPlan, setMyPlan] = useState([]);
  // Shared plan name state
  const [planName, setPlanName] = useState('My Workout Plan');

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.inactive,
        tabBarStyle: {
          backgroundColor: colors.tabBar,
          borderTopColor: colors.border,
          borderTopWidth: 1,
          paddingBottom: 8,
          paddingTop: 6,
          height: 65,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.06,
          shadowRadius: 10,
          elevation: 10,
        },
        tabBarIcon: ({ color, size }) => {
          const icons = {
            Home: '🏠',
            Workouts: '💪',
            Goals: '🎯',
            Profile: '👤',
          };
          return <Text style={{ fontSize: size - 4 }}>{icons[route.name]}</Text>;
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
          letterSpacing: 0.3,
        },
      })}
    >
      {/* Passing myPlan and planName as props to HomeScreen */}
      <Tab.Screen name="Home">
        {(props) => (
          <HomeScreen
            {...props}
            myPlan={myPlan}
            setMyPlan={setMyPlan}
            planName={planName}
            setPlanName={setPlanName}
          />
        )}
      </Tab.Screen>

      {/* Passing myPlan and setMyPlan to WorkoutStack */}
      <Tab.Screen name="Workouts">
        {(props) => <WorkoutStack {...props} myPlan={myPlan} setMyPlan={setMyPlan} />}
      </Tab.Screen>

      <Tab.Screen name="Goals" component={GoalSettingScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}