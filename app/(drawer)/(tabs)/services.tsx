import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';

import { COMPANY } from '@/constants/company';
import { SERVICES } from '@/constants/services';
import { Font } from '@/constants/typography';
import { useAppColors } from '@/hooks/use-app-colors';

const ICON_MAP: Record<(typeof SERVICES)[number]['icon'], keyof typeof MaterialIcons.glyphMap> = {
  glass: 'window',
  tile: 'view-module',
  cut: 'content-cut',
  edge: 'border-style',
  site: 'schedule',
};

export default function ServicesScreen() {
  const c = useAppColors();
  const tabBarHeight = useBottomTabBarHeight();

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: c.background }}
      contentContainerStyle={[styles.content, { paddingBottom: tabBarHeight + 12 }]}
      showsVerticalScrollIndicator={false}>
      {/* Header */}
      <Animated.View entering={FadeInUp.duration(500)}>
        <LinearGradient
          colors={c.gradientHero as unknown as [string, string]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.headerBanner}>
          <View style={styles.headerIcon}>
            <MaterialIcons name="auto-awesome" size={24} color="#fff" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.headerTitle, { fontFamily: Font.displaySemi }]}>Our services</Text>
            <Text style={[styles.headerSub, { fontFamily: Font.medium }]}>
              Every service is quoted after we review your order — the app never shows pricing.
            </Text>
          </View>
        </LinearGradient>
      </Animated.View>

      {/* Service Cards */}
      {SERVICES.map((s, i) => (
        <Animated.View key={s.id} entering={FadeInDown.delay(80 + i * 60).duration(450)}>
          <View style={[styles.card, { backgroundColor: c.card, borderColor: c.border }]}>
            <View style={styles.cardImageWrap}>
              <Image source={s.image} style={StyleSheet.absoluteFillObject} contentFit="cover" />
            </View>
            <View style={styles.cardBody}>
              <View style={styles.cardHeadRow}>
                <View style={[styles.cardIconCircle, { backgroundColor: c.badgeBg }]}>
                  <MaterialIcons name={ICON_MAP[s.icon]} size={24} color={s.gradient[0]} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.cardSubtitle, { color: c.tint, fontFamily: Font.bold }]}>{s.subtitle}</Text>
                  <Text style={[styles.cardTitle, { color: c.text, fontFamily: Font.displayBold }]}>{s.title}</Text>
                </View>
              </View>
              <Text style={[styles.cardDesc, { color: c.textSecondary, fontFamily: Font.medium }]}>
                {s.description}
              </Text>
              <View style={styles.featureList}>
                {s.features.map((f) => (
                  <View key={f} style={[styles.featureRow, { backgroundColor: c.badgeBg }]}>
                    <MaterialIcons name="check-circle" size={16} color={s.gradient[0]} />
                    <Text style={[styles.featureText, { color: c.text, fontFamily: Font.medium }]}>{f}</Text>
                  </View>
                ))}
              </View>
              <Pressable
                onPress={() => router.push('/(drawer)/(tabs)/order')}
                style={({ pressed }) => [styles.orderBtn, { backgroundColor: s.gradient[0], opacity: pressed ? 0.9 : 1 }]}>
                <MaterialIcons name="add-shopping-cart" size={18} color="#fff" />
                <Text style={[styles.orderBtnText, { fontFamily: Font.bold }]}>Order this service</Text>
              </Pressable>
            </View>
          </View>
        </Animated.View>
      ))}

      {/* Bottom CTA */}
      <View style={[styles.bottomCta, { backgroundColor: c.card, borderColor: c.border }]}>
        <MaterialIcons name="support-agent" size={28} color={c.tint} />
        <Text style={[styles.bottomCtaText, { color: c.textSecondary, fontFamily: Font.medium }]}>
          Need something bespoke? Describe it in the order form and our team will follow up by email.
        </Text>
        <Text style={[styles.bottomCtaLink, { color: c.tint, fontFamily: Font.bold }]}>
          {COMPANY.email}
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { paddingBottom: 0 },
  headerBanner: { marginHorizontal: 16, marginTop: 4, borderRadius: 20, padding: 20, flexDirection: 'row', alignItems: 'center', gap: 14, overflow: 'hidden' },
  headerIcon: { width: 48, height: 48, borderRadius: 14, backgroundColor: 'rgba(255,255,255,0.15)', alignItems: 'center', justifyContent: 'center' },
  headerTitle: { color: '#fff', fontSize: 20, marginBottom: 4 },
  headerSub: { color: 'rgba(255,255,255,0.8)', fontSize: 13, lineHeight: 18 },
  card: { marginHorizontal: 16, marginTop: 16, borderRadius: 22, overflow: 'hidden', borderWidth: StyleSheet.hairlineWidth },
  cardImageWrap: { height: 160, overflow: 'hidden' },
  cardHeadRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 14, marginBottom: 12 },
  cardIconCircle: { width: 48, height: 48, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  cardSubtitle: { fontSize: 11, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 4 },
  cardTitle: { fontSize: 22, lineHeight: 26 },
  cardBody: { padding: 18 },
  cardDesc: { fontSize: 14, lineHeight: 22, marginBottom: 14 },
  featureList: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 16 },
  featureRow: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 10 },
  featureText: { fontSize: 13 },
  orderBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingVertical: 14, borderRadius: 14 },
  orderBtnText: { color: '#fff', fontSize: 15 },
  bottomCta: { marginHorizontal: 16, marginTop: 20, borderRadius: 18, padding: 20, alignItems: 'center', borderWidth: StyleSheet.hairlineWidth, gap: 10 },
  bottomCtaText: { fontSize: 14, lineHeight: 21, textAlign: 'center' },
  bottomCtaLink: { fontSize: 14 },
});
