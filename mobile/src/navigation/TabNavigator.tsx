import React from 'react';
import { StyleSheet, View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { BlurView } from 'expo-blur';
import {
  House,
  Barbell,
  ClipboardText,
  ForkKnife,
  TrendUp,
} from 'phosphor-react-native';
import { colors, alpha, typography, sizes } from '../theme';
import type { RootTabParamList } from './types';
import { TodayScreen } from '../screens/TodayScreen';
import { WorkoutScreen } from '../screens/WorkoutScreen';
import { CheckinScreen } from '../screens/CheckinScreen';
import { NutritionScreen } from '../screens/NutritionScreen';
import { ProgressScreen } from '../screens/ProgressScreen';

const Tab = createBottomTabNavigator<RootTabParamList>();

export function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.textPrimary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarLabelStyle: styles.tabLabel,
        tabBarStyle: styles.tabBar,
        tabBarItemStyle: styles.tabItem,
        tabBarBackground: () => (
          <View style={StyleSheet.absoluteFill}>
            <BlurView
              intensity={sizes.tabBarBlur}
              tint="dark"
              style={StyleSheet.absoluteFill}
            />
            <View style={styles.tabOverlay} />
          </View>
        ),
      }}
    >
      <Tab.Screen
        name="Bugun"
        component={TodayScreen}
        options={{
          tabBarLabel: 'Bugün',
          tabBarIcon: ({ focused }) => (
            <House
              size={24}
              color={focused ? colors.brand : colors.textMuted}
              weight={focused ? 'fill' : 'regular'}
            />
          ),
        }}
      />

      <Tab.Screen
        name="Antrenman"
        component={WorkoutScreen}
        options={{
          tabBarLabel: 'Antrenman',
          tabBarIcon: ({ focused }) => (
            <Barbell
              size={24}
              color={focused ? colors.brand : colors.textMuted}
              weight={focused ? 'fill' : 'regular'}
            />
          ),
        }}
      />

      <Tab.Screen
        name="Checkin"
        component={CheckinScreen}
        options={{
          tabBarLabel: 'Check-in',
          tabBarIcon: ({ focused }) => (
            <ClipboardText
              size={24}
              color={focused ? colors.brand : colors.textMuted}
              weight={focused ? 'fill' : 'regular'}
            />
          ),
        }}
        listeners={({ navigation }) => ({
          tabPress: (e) => {
              e.preventDefault();
          },
         })}
      />

      <Tab.Screen
        name="Beslenme"
        component={NutritionScreen}
        options={{
          tabBarLabel: 'Beslenme',
          tabBarIcon: ({ focused }) => (
            <ForkKnife
              size={24}
              color={focused ? colors.brand : colors.textMuted}
              weight={focused ? 'fill' : 'regular'}
            />
          ),
        }}
      />

      <Tab.Screen
        name="Ilerleme"
        component={ProgressScreen}
        options={{
          tabBarLabel: 'İlerleme',
          tabBarIcon: ({ focused }) => (
            <TrendUp
              size={24}
              color={focused ? colors.brand : colors.textMuted}
              weight={focused ? 'fill' : 'regular'}
            />
          ),
        }}
        listeners={({ navigation }) => ({
          tabPress: (e) => {
              e.preventDefault();
          },
         })}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    position: 'absolute',
    height: sizes.tabBar,
    borderTopWidth: 0,
    elevation: 0,
    backgroundColor: 'transparent',
    paddingTop: 8,
  },
  tabOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: alpha(colors.bg, 0.78),
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.surface2,
  },
  tabItem: {
    paddingVertical: 4,
  },
  tabLabel: {
    ...typography.tab,
    marginTop: 4,
  },
});