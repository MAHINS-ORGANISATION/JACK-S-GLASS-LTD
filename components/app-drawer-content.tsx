import { DrawerContentComponentProps } from '@react-navigation/drawer';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { LinearGradient } from 'expo-linear-gradient';
import { Href, router } from 'expo-router';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { COMPANY } from '@/constants/company';
import { Font } from '@/constants/typography';
import { useProfile } from '@/context/profile-context';
import { useAppColors } from '@/hooks/use-app-colors';

type Item = { key: string; label: string; icon: keyof typeof MaterialIcons.glyphMap; href: string; color: string };

const ITEMS: Item[] = [
  { key: 'profile', label: 'Profile', icon: 'person-outline', href: '/(drawer)/profile', color: '#0d9488' },
  { key: 'settings', label: 'Settings', icon: 'tune', href: '/(drawer)/settings', color: '#8b5cf6' },
  { key: 'privacy', label: 'Privacy policy', icon: 'shield', href: '/(drawer)/privacy', color: '#059669' },
  { key: 'app-info', label: 'App info', icon: 'info-outline', href: '/(drawer)/app-info', color: '#0ea5e9' },
  { key: 'contact', label: 'Contact', icon: 'mail-outline', href: '/(drawer)/(tabs)/contact', color: '#f59e0b' },
];

export function AppDrawerContent(props: DrawerContentComponentProps) {
  const c = useAppColors();
  const { profile } = useProfile();
  const insets = useSafeAreaInsets();

  const go = (href: string) => {
    props.navigation.closeDrawer();
    router.push(href as Href);
  };

  return (
    <View style={[styles.root, { backgroundColor: c.background, paddingTop: insets.top }]}>
      <LinearGradient
        colors={[c.gradientStart, c.background]}
        start={{ x: 0, y: 0 }}
        end={{ x: 0.5, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Animated.View entering={FadeInDown.duration(420)}>
          {/* Profile Hero */}
          <Pressable
            onPress={() => go('/(drawer)/profile')}
            style={[styles.hero, { backgroundColor: c.card, borderColor: c.border }]}>
            <LinearGradient
              colors={c.gradientHero as unknown as [string, string]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.heroGrad}
            />
            <View style={styles.avatarRing}>
              <Text style={styles.emoji}>{profile?.emoji ?? '👤'}</Text>
            </View>
            <View style={styles.heroText}>
              <Text style={[styles.heroName, { color: '#fff', fontFamily: Font.bold }]}>
                {profile?.displayName?.trim() ? profile.displayName : 'Your profile'}
              </Text>
              <Text style={[styles.heroSub, { fontFamily: Font.medium }]}>
                {profile?.email ?? 'Tap to create or edit'}
              </Text>
            </View>
            <MaterialIcons name="chevron-right" size={22} color="rgba(255,255,255,0.6)" />
          </Pressable>

          <View style={styles.brandRow}>
            <View style={[styles.brandDot, { backgroundColor: c.tint }]} />
            <Text style={[styles.co, { color: c.textSecondary, fontFamily: Font.semi }]}>{COMPANY.legalName}</Text>
          </View>

          {ITEMS.map((it, i) => (
            <Animated.View key={it.key} entering={FadeInDown.delay(60 + i * 40).duration(350)}>
              <Pressable
                onPress={() => go(it.href)}
                style={({ pressed }) => [
                  styles.row,
                  { backgroundColor: pressed ? c.badgeBg : 'transparent' },
                ]}>
                <View style={[styles.rowIcon, { backgroundColor: it.color + '14' }]}>
                  <MaterialIcons name={it.icon} size={20} color={it.color} />
                </View>
                <Text style={[styles.rowLabel, { color: c.text, fontFamily: Font.semi }]}>{it.label}</Text>
                <MaterialIcons name="chevron-right" size={20} color={c.textSecondary} />
              </Pressable>
            </Animated.View>
          ))}
        </Animated.View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { paddingHorizontal: 16, paddingBottom: 32 },
  hero: {
    borderRadius: 20,
    borderWidth: StyleSheet.hairlineWidth,
    overflow: 'hidden',
    marginBottom: 18,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  heroGrad: { ...StyleSheet.absoluteFillObject },
  avatarRing: {
    width: 52,
    height: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.15)',
  },
  emoji: { fontSize: 26 },
  heroText: { flex: 1, minWidth: 0 },
  heroName: { fontSize: 18, color: '#fff' },
  heroSub: { fontSize: 12, marginTop: 2, color: 'rgba(255,255,255,0.7)' },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginLeft: 4, marginBottom: 14 },
  brandDot: { width: 5, height: 5, borderRadius: 2.5 },
  co: { fontSize: 10, letterSpacing: 1.2, textTransform: 'uppercase' },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 13,
    paddingHorizontal: 12,
    borderRadius: 14,
    gap: 12,
    marginBottom: 2,
  },
  rowIcon: { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  rowLabel: { flex: 1, fontSize: 16 },
});
