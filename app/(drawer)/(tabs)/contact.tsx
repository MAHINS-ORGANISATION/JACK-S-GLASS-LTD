import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { LinearGradient } from 'expo-linear-gradient';
import * as Linking from 'expo-linking';
import React, { useState } from 'react';
import { LayoutAnimation, Platform, Pressable, ScrollView, StyleSheet, Text, UIManager, View } from 'react-native';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';

import { COMPANY, WORKING_HOURS } from '@/constants/company';
import { CONTACT_FAQ } from '@/constants/faq';
import { Font } from '@/constants/typography';
import { useAppColors } from '@/hooks/use-app-colors';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const HOUR_ICONS: Record<string, keyof typeof MaterialIcons.glyphMap> = {
  'Monday – Friday': 'work',
  Saturday: 'event-available',
  'Sunday & bank holidays': 'weekend',
};

export default function ContactScreen() {
  const c = useAppColors();
  const tabBarHeight = useBottomTabBarHeight();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggle = (i: number) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setOpenFaq((prev) => (prev === i ? null : i));
  };

  const mail = () => {
    Linking.openURL(
      `mailto:${COMPANY.email}?subject=${encodeURIComponent(`${COMPANY.appDisplayName} — enquiry`)}`,
    ).catch(() => {});
  };

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: c.background }}
      contentContainerStyle={[styles.content, { paddingBottom: tabBarHeight + 12 }]}
      showsVerticalScrollIndicator={false}>
      {/* Hero Banner */}
      <Animated.View entering={FadeInUp.duration(500)}>
        <LinearGradient
          colors={c.gradientHero as unknown as [string, string]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.heroBanner}>
          <View style={styles.heroIconCircle}>
            <MaterialIcons name="mark-email-read" size={32} color="#fff" />
          </View>
          <Text style={[styles.heroTitle, { fontFamily: Font.displayBold }]}>Get in touch</Text>
          <Text style={[styles.heroSub, { fontFamily: Font.medium }]}>
            For clarity and a written record, we use a single contact channel.
          </Text>
        </LinearGradient>
      </Animated.View>

      {/* Email Card */}
      <Animated.View entering={FadeInDown.delay(100).duration(450)}>
        <Pressable
          onPress={mail}
          style={({ pressed }) => [
            styles.emailCard,
            { backgroundColor: c.card, borderColor: c.border, transform: [{ scale: pressed ? 0.98 : 1 }] },
          ]}>
          <View style={[styles.emailIcon, { backgroundColor: c.badgeBg }]}>
            <MaterialIcons name="alternate-email" size={26} color={c.tint} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.emailLabel, { color: c.textSecondary, fontFamily: Font.semi }]}>EMAIL US</Text>
            <Text style={[styles.email, { color: c.tint, fontFamily: Font.bold }]}>{COMPANY.email}</Text>
          </View>
          <View style={[styles.openBadge, { backgroundColor: c.badgeBg }]}>
            <MaterialIcons name="open-in-new" size={18} color={c.tint} />
          </View>
        </Pressable>
      </Animated.View>

      {/* Working Hours */}
      <Animated.View entering={FadeInDown.delay(200).duration(450)}>
        <View style={styles.sectionHeader}>
          <MaterialIcons name="schedule" size={20} color={c.tint} />
          <Text style={[styles.sectionTitle, { color: c.text, fontFamily: Font.displaySemi }]}>Working hours</Text>
        </View>
        <View style={[styles.hoursCard, { backgroundColor: c.card, borderColor: c.border }]}>
          {WORKING_HOURS.map((row, i) => {
            const iconName = HOUR_ICONS[row.days] || 'schedule';
            const isLast = i === WORKING_HOURS.length - 1;
            const isClosed = row.hours === 'Closed';
            return (
              <View key={row.days} style={[styles.hoursRow, !isLast && { borderBottomColor: c.border, borderBottomWidth: StyleSheet.hairlineWidth }]}>
                <View style={[styles.hourIcon, { backgroundColor: isClosed ? `${c.danger}12` : c.badgeBg }]}>
                  <MaterialIcons name={iconName} size={18} color={isClosed ? c.danger : c.tint} />
                </View>
                <Text style={[styles.hoursDay, { color: c.text, fontFamily: Font.semi }]}>{row.days}</Text>
                <Text style={[styles.hoursTime, { color: isClosed ? c.danger : c.textSecondary, fontFamily: Font.medium }]}>{row.hours}</Text>
              </View>
            );
          })}
        </View>
      </Animated.View>

      {/* FAQ */}
      <Animated.View entering={FadeInDown.delay(300).duration(450)}>
        <View style={styles.sectionHeader}>
          <MaterialIcons name="help" size={20} color={c.tint} />
          <Text style={[styles.sectionTitle, { color: c.text, fontFamily: Font.displaySemi }]}>FAQ</Text>
        </View>
        <Text style={[styles.faqIntro, { color: c.textSecondary, fontFamily: Font.medium }]}>
          Quick answers to common questions. Tap to expand.
        </Text>
        {CONTACT_FAQ.map((item, i) => {
          const isOpen = openFaq === i;
          return (
            <Pressable
              key={item.q}
              onPress={() => toggle(i)}
              style={[styles.faqItem, { borderColor: isOpen ? c.tint : c.border, backgroundColor: c.card }]}>
              <View style={styles.faqHead}>
                <View style={[styles.faqNumBadge, { backgroundColor: isOpen ? c.tint : c.badgeBg }]}>
                  <Text style={[styles.faqNum, { color: isOpen ? '#fff' : c.tint, fontFamily: Font.bold }]}>{i + 1}</Text>
                </View>
                <Text style={[styles.faqQ, { color: c.text, fontFamily: Font.semi }]}>{item.q}</Text>
                <MaterialIcons name={isOpen ? 'expand-less' : 'expand-more'} size={24} color={c.textSecondary} />
              </View>
              {isOpen && (
                <Text style={[styles.faqA, { color: c.textSecondary, fontFamily: Font.medium }]}>{item.a}</Text>
              )}
            </Pressable>
          );
        })}
      </Animated.View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { paddingBottom: 0 },
  heroBanner: { marginHorizontal: 16, marginTop: 4, borderRadius: 24, padding: 28, alignItems: 'center', gap: 12, overflow: 'hidden' },
  heroIconCircle: { width: 64, height: 64, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.15)', alignItems: 'center', justifyContent: 'center' },
  heroTitle: { color: '#fff', fontSize: 26, textAlign: 'center' },
  heroSub: { color: 'rgba(255,255,255,0.8)', fontSize: 14, lineHeight: 20, textAlign: 'center' },
  emailCard: { marginHorizontal: 16, marginTop: 18, flexDirection: 'row', alignItems: 'center', gap: 14, padding: 18, borderRadius: 18, borderWidth: StyleSheet.hairlineWidth },
  emailIcon: { width: 52, height: 52, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  emailLabel: { fontSize: 10, letterSpacing: 1.2, marginBottom: 4 },
  email: { fontSize: 16 },
  openBadge: { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginHorizontal: 20, marginTop: 28, marginBottom: 14 },
  sectionTitle: { fontSize: 20 },
  hoursCard: { marginHorizontal: 16, borderRadius: 18, borderWidth: StyleSheet.hairlineWidth, overflow: 'hidden' },
  hoursRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 16, paddingHorizontal: 16, gap: 12 },
  hourIcon: { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  hoursDay: { flex: 1, fontSize: 15 },
  hoursTime: { fontSize: 15 },
  faqIntro: { fontSize: 14, lineHeight: 20, marginHorizontal: 20, marginBottom: 12 },
  faqItem: { marginHorizontal: 16, borderRadius: 16, borderWidth: 1.5, padding: 16, marginBottom: 10 },
  faqHead: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  faqNumBadge: { width: 28, height: 28, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  faqNum: { fontSize: 13 },
  faqQ: { flex: 1, fontSize: 15, lineHeight: 21 },
  faqA: { marginTop: 12, marginLeft: 40, fontSize: 14, lineHeight: 22 },
});
