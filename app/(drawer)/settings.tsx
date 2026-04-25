import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ScreenHeader } from '@/components/screen-header';
import { Font } from '@/constants/typography';
import { ThemePreference, useThemePreference } from '@/context/theme-preference-context';
import { useAppColors } from '@/hooks/use-app-colors';

type ThemeOption = { key: ThemePreference; label: string; hint: string; icon: keyof typeof MaterialIcons.glyphMap; color: string };

const OPTIONS: ThemeOption[] = [
  { key: 'system', label: 'System default', hint: 'Match your device setting', icon: 'smartphone', color: '#0ea5e9' },
  { key: 'light', label: 'Light mode', hint: 'Bright surfaces, best for day', icon: 'light-mode', color: '#f59e0b' },
  { key: 'dark', label: 'Dark mode', hint: 'Low-glare, easier on the eyes', icon: 'dark-mode', color: '#8b5cf6' },
];

export default function SettingsScreen() {
  const c = useAppColors();
  const insets = useSafeAreaInsets();
  const { preference, setPreference } = useThemePreference();

  return (
    <View style={[styles.root, { backgroundColor: c.background }]}>
      <ScreenHeader title="Settings" />
      <ScrollView contentContainerStyle={[styles.scroll, { paddingBottom: insets.bottom + 12 }]} showsVerticalScrollIndicator={false}>
        <Animated.View entering={FadeInDown.duration(400)}>
          <View style={[styles.card, { backgroundColor: c.card, borderColor: c.border }]}>
            <View style={styles.cardHeader}>
              <MaterialIcons name="palette" size={20} color={c.tint} />
              <Text style={[styles.cardTitle, { color: c.text, fontFamily: Font.semi }]}>Appearance</Text>
            </View>
            <Text style={[styles.cardHint, { color: c.textSecondary, fontFamily: Font.medium }]}>
              Theme applies only inside this app. No data leaves your device.
            </Text>

            {OPTIONS.map((opt, i) => {
              const active = preference === opt.key;
              return (
                <Animated.View key={opt.key} entering={FadeInDown.delay(60 + i * 40).duration(350)}>
                  <Pressable
                    onPress={() => setPreference(opt.key)}
                    style={[
                      styles.row,
                      { borderColor: active ? c.tint : c.inputBorder, backgroundColor: active ? c.badgeBg : c.inputBg },
                    ]}>
                    <View style={[styles.rowIcon, { backgroundColor: opt.color + '18' }]}>
                      <MaterialIcons name={opt.icon} size={22} color={opt.color} />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={[styles.rowTitle, { color: c.text, fontFamily: Font.semi }]}>{opt.label}</Text>
                      <Text style={[styles.rowHint, { color: c.textSecondary, fontFamily: Font.medium }]}>{opt.hint}</Text>
                    </View>
                    <View style={[styles.radio, { borderColor: active ? c.tint : c.inputBorder }]}>
                      {active && <View style={[styles.radioInner, { backgroundColor: c.tint }]} />}
                    </View>
                  </Pressable>
                </Animated.View>
              );
            })}
          </View>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(200).duration(400)}>
          <View style={[styles.card, { backgroundColor: c.card, borderColor: c.border }]}>
            <View style={styles.cardHeader}>
              <MaterialIcons name="shield" size={20} color={c.tint} />
              <Text style={[styles.cardTitle, { color: c.text, fontFamily: Font.semi }]}>Privacy</Text>
            </View>
            <View style={styles.privacyRow}>
              <MaterialIcons name="check-circle" size={18} color={c.success} />
              <Text style={[styles.privacyText, { color: c.textSecondary, fontFamily: Font.medium }]}>No permissions requested</Text>
            </View>
            <View style={styles.privacyRow}>
              <MaterialIcons name="check-circle" size={18} color={c.success} />
              <Text style={[styles.privacyText, { color: c.textSecondary, fontFamily: Font.medium }]}>No analytics or tracking</Text>
            </View>
            <View style={styles.privacyRow}>
              <MaterialIcons name="check-circle" size={18} color={c.success} />
              <Text style={[styles.privacyText, { color: c.textSecondary, fontFamily: Font.medium }]}>Profile stored only on device</Text>
            </View>
          </View>
        </Animated.View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { padding: 16, paddingBottom: 16 },
  card: { borderRadius: 18, borderWidth: StyleSheet.hairlineWidth, padding: 18, marginBottom: 14 },
  cardHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 },
  cardTitle: { fontSize: 17 },
  cardHint: { fontSize: 14, lineHeight: 20, marginBottom: 16 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 14,
    borderWidth: 1.5,
    marginBottom: 8,
    gap: 12,
  },
  rowIcon: { width: 42, height: 42, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  rowTitle: { fontSize: 16, marginBottom: 2 },
  rowHint: { fontSize: 13 },
  radio: { width: 24, height: 24, borderRadius: 12, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  radioInner: { width: 12, height: 12, borderRadius: 6 },
  privacyRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 8 },
  privacyText: { fontSize: 14 },
});
