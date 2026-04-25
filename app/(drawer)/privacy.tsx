import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ScreenHeader } from '@/components/screen-header';
import { COMPANY } from '@/constants/company';
import { Font } from '@/constants/typography';
import { useAppColors } from '@/hooks/use-app-colors';

export default function PrivacyScreen() {
  const c = useAppColors();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.root, { backgroundColor: c.background }]}>
      <ScreenHeader title="Privacy policy" />
      <ScrollView contentContainerStyle={[styles.scroll, { paddingBottom: insets.bottom + 12 }]} showsVerticalScrollIndicator={false}>
        <Text style={[styles.p, { color: c.textSecondary, fontFamily: Font.medium }]}>
          {COMPANY.appDisplayName} is designed with privacy as a default. This policy describes how the app behaves on
          your device. It is not legal advice.
        </Text>
        <Text style={[styles.h, { color: c.text, fontFamily: Font.displaySemi }]}>No permissions required</Text>
        <Text style={[styles.p, { color: c.textSecondary, fontFamily: Font.medium }]}>
          The app does not request operating-system permissions (such as camera, microphone, location, or contacts). You
          can use every feature without granting access to sensors or personal data stores.
        </Text>
        <Text style={[styles.h, { color: c.text, fontFamily: Font.displaySemi }]}>No collection or storage by us</Text>
        <Text style={[styles.p, { color: c.textSecondary, fontFamily: Font.medium }]}>
          {COMPANY.legalName} does not collect, transmit, or store your personal data on our servers through this app.
          There is no analytics SDK, no advertising identifier, and no account system tied to our servers for this
          experience.
        </Text>
        <Text style={[styles.h, { color: c.text, fontFamily: Font.displaySemi }]}>Optional local profile</Text>
        <Text style={[styles.p, { color: c.textSecondary, fontFamily: Font.medium }]}>
          If you choose to create a profile, it is saved only on your device using local storage so that PDF exports
          and the in-app experience can include your details. Deleting the profile removes that data from your device.
        </Text>
        <Text style={[styles.h, { color: c.text, fontFamily: Font.displaySemi }]}>PDF and sharing</Text>
        <Text style={[styles.p, { color: c.textSecondary, fontFamily: Font.medium }]}>
          When you generate a PDF, the system print/share sheet may let you send the file to another app you choose
          (e.g. email or cloud storage). That action is governed by those apps and your device — not by a background
          upload from {COMPANY.appDisplayName}.
        </Text>
        <Text style={[styles.h, { color: c.text, fontFamily: Font.displaySemi }]}>Contact</Text>
        <Text style={[styles.p, { color: c.textSecondary, fontFamily: Font.medium }]}>
          Questions about this policy: {COMPANY.email}
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { padding: 20 },
  h: { fontSize: 18, marginTop: 20, marginBottom: 8 },
  p: { fontSize: 15, lineHeight: 24 },
});
