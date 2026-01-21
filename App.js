// SHRANI KOT: App.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { NavigationContainer, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import { Home, Users, Gift, UserCircle } from 'lucide-react-native'; // Dodana UserCircle ikona

// Ekrani
import LoginScreen from './screens/LoginScreen'; // <--- NOV LOGIN
import OnboardingScreen from './screens/OnboardingScreen';
import HomeScreen from './screens/HomeScreen';
import SquadScreen from './screens/SquadScreen';
import StoreScreen from './screens/StoreScreen';
import ProfileScreen from './screens/ProfileScreen'; // <--- NOV PROFIL

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const COLORS = {
  primary: '#00C8FF',
  bg: '#101015',
  tabBar: '#1A1A22',
  inactive: '#666'
};

// GLAVNA NAVIGACIJA (TABI)
function MainApp() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: COLORS.tabBar,
          borderTopColor: '#333',
          height: 70, // Malo višje za 4 tabe
          paddingBottom: 25,
          paddingTop: 10
        },
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.inactive,
        tabBarLabelStyle: { fontWeight: 'bold', fontSize: 9 }
      }}
    >
      <Tab.Screen 
        name="Focus" 
        component={HomeScreen} 
        options={{
          tabBarIcon: ({ color }) => <Home color={color} size={24} />,
          tabBarLabel: 'MOJ FLOW'
        }}
      />
      <Tab.Screen 
        name="Squad" 
        component={SquadScreen} 
        options={{
          tabBarIcon: ({ color }) => <Users color={color} size={24} />,
          tabBarLabel: 'SQUAD'
        }}
      />
      <Tab.Screen 
        name="Ugodnosti" 
        component={StoreScreen} 
        options={{
          tabBarIcon: ({ color }) => <Gift color={color} size={24} />,
          tabBarLabel: 'UGODNOSTI'
        }}
      />
      {/* NOV TAB ZA PAKET */}
      <Tab.Screen 
        name="MojPaket" 
        component={ProfileScreen} 
        options={{
          tabBarIcon: ({ color }) => <UserCircle color={color} size={24} />,
          tabBarLabel: 'MOJ PAKET'
        }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <View style={{ flex: 1, backgroundColor: COLORS.bg }}>
      <NavigationContainer theme={{
        ...DarkTheme,
        colors: { ...DarkTheme.colors, background: COLORS.bg }
      }}>
        <StatusBar style="light" />
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          
          {/* 1. Onboarding (Manual) */}
          <Stack.Screen name="Onboarding" component={OnboardingScreen} />
          
          {/* 2. Login (NOVO) */}
          <Stack.Screen name="Login" component={LoginScreen} />

          {/* 3. Glavna Aplikacija */}
          <Stack.Screen name="Main" component={MainApp} />
          
        </Stack.Navigator>
      </NavigationContainer>

      {/* WATERMARK */}
      <View style={styles.watermarkContainer} pointerEvents="none">
        <Text style={styles.watermarkText}>POWERED BY DAMACIA TECH</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  watermarkContainer: {
    position: 'absolute',
    bottom: 5, 
    width: '100%',
    alignItems: 'center',
    zIndex: 9999,
    opacity: 0.3
  },
  watermarkText: {
    color: 'white',
    fontSize: 9,
    fontWeight: 'bold',
    letterSpacing: 1.5,
    textTransform: 'uppercase'
  }
});