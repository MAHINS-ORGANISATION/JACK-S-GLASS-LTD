import { Drawer } from 'expo-router/drawer';
import React from 'react';

import { AppDrawerContent } from '@/components/app-drawer-content';
import { useAppColors } from '@/hooks/use-app-colors';

export default function DrawerLayout() {
  const c = useAppColors();

  return (
    <Drawer
      drawerContent={(props) => <AppDrawerContent {...props} />}
      screenOptions={{
        headerShown: false,
        drawerStyle: {
          width: 320,
          backgroundColor: c.background,
        },
        drawerActiveTintColor: c.tint,
        drawerInactiveTintColor: c.textSecondary,
        overlayColor: c.overlay,
      }}
    />
  );
}
