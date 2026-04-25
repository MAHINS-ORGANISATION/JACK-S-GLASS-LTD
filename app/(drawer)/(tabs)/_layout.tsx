import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Tabs } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { DrawerMenuButton } from '@/components/drawer-menu-button';
import { HapticTab } from '@/components/haptic-tab';
import { COMPANY } from '@/constants/company';
import { Font } from '@/constants/typography';
import { useAppColors } from '@/hooks/use-app-colors';

export default function TabLayout() {
  const c = useAppColors();
  const insets = useSafeAreaInsets();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: c.tint,
        tabBarInactiveTintColor: c.tabIconDefault,
        tabBarStyle: {
          backgroundColor: c.card,
          borderTopColor: c.border,
          borderTopWidth: StyleSheet.hairlineWidth,
          height: 56 + insets.bottom,
          paddingBottom: Math.max(insets.bottom, 8),
          paddingTop: 8,
          elevation: 0,
          shadowOpacity: 0,
        },
        tabBarLabelStyle: {
          fontFamily: Font.semi,
          fontSize: 10,
          letterSpacing: 0.3,
        },
        headerShown: true,
        headerStyle: {
          backgroundColor: c.background,
          elevation: 0,
          shadowOpacity: 0,
          borderBottomWidth: StyleSheet.hairlineWidth,
          borderBottomColor: c.border,
        },
        headerTitle: () => (
          <View style={styles.headerTitleWrap}>
            <View style={styles.brandRow}>
              <View style={[styles.brandDot, { backgroundColor: c.tint }]} />
              <Text
                style={[styles.headerTitle, { color: c.text, fontFamily: Font.bold }]}
                numberOfLines={2}>
                {COMPANY.legalName}
              </Text>
            </View>
            <Text style={[styles.headerSub, { color: c.textSecondary, fontFamily: Font.medium }]}>
              {COMPANY.tagline}
            </Text>
          </View>
        ),
        headerTitleAlign: 'left',
        headerLeft: () => <DrawerMenuButton />,
        headerRight: () => <View style={{ width: 40 }} />,
        tabBarButton: HapticTab,
      }}>
      <Tabs.Screen
        name="home"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <MaterialIcons name="home" color={color} size={24} />,
        }}
      />
      <Tabs.Screen
        name="services"
        options={{
          title: 'Services',
          tabBarIcon: ({ color }) => <MaterialIcons name="auto-awesome" color={color} size={24} />,
        }}
      />
      <Tabs.Screen
        name="order"
        options={{
          title: 'Order',
          tabBarIcon: ({ color }) => <MaterialIcons name="add-shopping-cart" color={color} size={24} />,
        }}
      />
      <Tabs.Screen
        name="blog"
        options={{
          title: 'Blog',
          tabBarIcon: ({ color }) => <MaterialIcons name="menu-book" color={color} size={24} />,
        }}
      />
      <Tabs.Screen
        name="contact"
        options={{
          title: 'Contact',
          tabBarIcon: ({ color }) => <MaterialIcons name="mail-outline" color={color} size={24} />,
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  headerTitleWrap: { maxWidth: 280 },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  brandDot: { width: 7, height: 7, borderRadius: 3.5 },
  headerTitle: { fontSize: 17, letterSpacing: 0.5 },
  headerSub: { fontSize: 10, marginTop: 2, opacity: 0.85 },
});
