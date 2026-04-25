import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { router } from 'expo-router';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Font } from '@/constants/typography';
import { useAppColors } from '@/hooks/use-app-colors';

export function ScreenHeader({ title }: { title: string }) {
  const c = useAppColors();
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.bar,
        {
          paddingTop: insets.top + 4,
          backgroundColor: c.background,
          borderBottomColor: c.border,
        },
      ]}>
      <Pressable onPress={() => router.back()} hitSlop={12} style={styles.back}>
        <MaterialIcons name="arrow-back" size={24} color={c.text} />
      </Pressable>
      <Text style={[styles.title, { color: c.text, fontFamily: Font.displaySemi }]} numberOfLines={1}>
        {title}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom: 12,
    paddingHorizontal: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
    gap: 4,
  },
  back: { padding: 4 },
  title: { fontSize: 20, flex: 1 },
});
