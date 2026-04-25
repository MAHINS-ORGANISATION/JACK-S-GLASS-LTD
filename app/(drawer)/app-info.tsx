import Constants from 'expo-constants';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ScreenHeader } from '@/components/screen-header';
import { COMPANY } from '@/constants/company';
import { Font } from '@/constants/typography';
import { useAppColors } from '@/hooks/use-app-colors';

export default function AppInfoScreen() {
  const c = useAppColors();
  const insets = useSafeAreaInsets();
  const version = Constants.expoConfig?.version ?? '1.0.0';

  return (
    <View style={[styles.root, { backgroundColor: c.background }]}>
      <ScreenHeader title="App info" />
      <ScrollView contentContainerStyle={[styles.scroll, { paddingBottom: insets.bottom + 12 }]}>
        <Text style={[styles.title, { color: c.text, fontFamily: Font.displayBold }]}>{COMPANY.appDisplayName}</Text>
        <Text style={[styles.tag, { color: c.tint, fontFamily: Font.semi }]}>{COMPANY.legalName}</Text>
        <Text style={[styles.body, { color: c.textSecondary, fontFamily: Font.medium }]}>{COMPANY.tagline}</Text>
        <View style={[styles.card, { borderColor: c.border, backgroundColor: c.card }]}>
          <Row label="Version" value={version} colors={c} />
          <Row label="Runtime" value={Constants.appOwnership === 'expo' ? 'Expo' : 'Standalone'} colors={c} />
        </View>
        <Text style={[styles.footer, { color: c.textSecondary, fontFamily: Font.medium }]}>
          Crafted UI with React Native and Expo. Photography is bundled in the app for offline use.
        </Text>
      </ScrollView>
    </View>
  );
}

function Row({
  label,
  value,
  colors,
}: {
  label: string;
  value: string;
  colors: ReturnType<typeof useAppColors>;
}) {
  return (
    <View style={[styles.row, { borderBottomColor: colors.border }]}>
      <Text style={[styles.rowLabel, { color: colors.textSecondary, fontFamily: Font.semi }]}>{label}</Text>
      <Text style={[styles.rowValue, { color: colors.text, fontFamily: Font.medium }]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { padding: 20, paddingBottom: 16 },
  title: { fontSize: 26, marginBottom: 4 },
  tag: { fontSize: 13, letterSpacing: 0.5, marginBottom: 12 },
  body: { fontSize: 15, lineHeight: 22, marginBottom: 20 },
  card: { borderRadius: 14, borderWidth: StyleSheet.hairlineWidth, overflow: 'hidden' },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  rowLabel: { fontSize: 14 },
  rowValue: { fontSize: 14 },
  footer: { marginTop: 24, fontSize: 13, lineHeight: 20 },
});
