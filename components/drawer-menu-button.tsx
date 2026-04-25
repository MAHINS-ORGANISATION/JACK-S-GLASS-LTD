import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { DrawerActions } from '@react-navigation/native';
import { useNavigation } from 'expo-router';
import React from 'react';
import { Pressable, StyleSheet } from 'react-native';

import { useAppColors } from '@/hooks/use-app-colors';

/** Tab screens sit under the drawer; target the drawer navigator explicitly (see expo-router useNavigation parent arg). */
export function DrawerMenuButton() {
  const drawerNav = useNavigation('/(drawer)');
  const c = useAppColors();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Open menu"
      hitSlop={12}
      onPress={() => drawerNav.dispatch(DrawerActions.openDrawer())}
      style={styles.btn}>
      <MaterialIcons name="menu" size={26} color={c.text} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: { padding: 4, marginLeft: 4 },
});
