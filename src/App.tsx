import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import AsyncStorage from '@react-native-async-storage/async-storage';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import LoginScreen from './screens/LoginScreen';
import DashboardScreen from './screens/DashboardScreen';
import WorkoutsScreen from './screens/WorkoutsScreen';
import StepsScreen from './screens/StepsScreen';
import AnalyticsScreen from './screens/AnalyticsScreen';
import CommunityScreen from './screens/CommunityScreen';
import ChatScreen from './screens/ChatScreen';
import CoachingScreen from './screens/CoachingScreen';
import ProfileScreen from './screens/ProfileScreen';
import { useAppStore } from './context/store';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const DashboardTabs = () => (
  <Tab.Navigator
    screenOptions={({ route }) => ({
      headerShown: false,
      tabBarIcon: ({ color, size }) => {
        const icons: Record<string, string> = {
          Dashboard: 'dashboard', Workouts: 'fitness-center', Steps: 'directions-walk',
          Analytics: 'bar-chart', Community: 'people', Chat: 'chat',
          Coaching: 'school', Profile: 'person',
        };
        return <MaterialIcons name={icons[route.name]} size={size} color={color} />;
      },
      tabBarActiveTintColor: '#C8FF00',
      tabBarInactiveTintColor: '#808691',
      tabBarStyle: { backgroundColor: '#151821', borderTopColor: '#2A2D38', height: 60, paddingBottom: 8 },
    })}
  >
    <Tab.Screen name="Dashboard" component={DashboardScreen} />
    <Tab.Screen name="Workouts" component={WorkoutsScreen} />
    <Tab.Screen name="Steps" component={StepsScreen} />
    <Tab.Screen name="Analytics" component={AnalyticsScreen} />
    <Tab.Screen name="Community" component={CommunityScreen} />
    <Tab.Screen name="Chat" component={ChatScreen} />
    <Tab.Screen name="Coaching" component={CoachingScreen} />
    <Tab.Screen name="Profile" component={ProfileScreen} />
  </Tab.Navigator>
);

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [userToken, setUserToken] = useState<string | null>(null);
  const { setToken, token } = useAppStore();

  useEffect(() => {
    const bootstrapAsync = async () => {
      try {
        const savedToken = await AsyncStorage.getItem('userToken');
        if (savedToken) {
          setToken(savedToken);
          setUserToken(savedToken);
        }
      } finally {
        setIsLoading(false);
      }
    };
    bootstrapAsync();
  }, [setToken]);

  if (isLoading) return null;

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {userToken || token ? (
          <Stack.Screen name="Main" component={DashboardTabs} />
        ) : (
          <Stack.Screen name="Login" component={LoginScreen} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
