import AsyncStorage from '@react-native-async-storage/async-storage';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useRef, useState } from 'react';
import {
  Dimensions,
  FlatList,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Animated, { FadeIn, FadeInDown, FadeInUp, SlideInRight } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { COMPANY } from '@/constants/company';
import { Font } from '@/constants/typography';
import { useAppColors } from '@/hooks/use-app-colors';
import { STORAGE_KEYS } from '@/lib/storage-keys';

const { width: W, height: H } = Dimensions.get('window');

type Slide = {
  key: string;
  icon: keyof typeof MaterialIcons.glyphMap;
  iconColor: string;
  iconBg: string;
  gradient: [string, string, string];
  title: string;
  highlight: string;
  body: string;
  features: string[];
};

const SLIDES: Slide[] = [
  {
    key: '1',
    icon: 'diamond',
    iconColor: '#0d9488',
    iconBg: 'rgba(13,148,136,0.12)',
    gradient: ['#ecfdf5', '#ccfbf1', '#f0fdfa'],
    title: 'Crafted with',
    highlight: 'Precision',
    body: 'Expert shaping and finishing for flat glass and ceramic tiles — engineered for clarity and perfect fit.',
    features: ['CNC precision cutting', 'Toughened glass', 'Large-format tiles'],
  },
  {
    key: '2',
    icon: 'receipt-long',
    iconColor: '#8b5cf6',
    iconBg: 'rgba(139,92,246,0.12)',
    gradient: ['#ede9fe', '#ddd6fe', '#f5f3ff'],
    title: 'Professional',
    highlight: 'Ordering',
    body: 'Place structured orders in minutes. Every confirmation exports to a polished PDF for your records.',
    features: ['Step-by-step flow', 'PDF export', 'Shareable summary'],
  },
  {
    key: '3',
    icon: 'verified-user',
    iconColor: '#059669',
    iconBg: 'rgba(5,150,105,0.12)',
    gradient: ['#d1fae5', '#a7f3d0', '#ecfdf5'],
    title: 'Your data stays',
    highlight: 'Private',
    body: 'No tracking, no cloud sync. Your optional profile lives only on your device — always under your control.',
    features: ['Zero permissions', 'Local storage only', 'No analytics'],
  },
];

export default function OnboardingScreen() {
  const c = useAppColors();
  const insets = useSafeAreaInsets();
  const listRef = useRef<FlatList>(null);
  const [index, setIndex] = useState(0);

  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const i = Math.round(e.nativeEvent.contentOffset.x / W);
    if (i !== index && i >= 0 && i < SLIDES.length) setIndex(i);
  };

  const finish = async () => {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.onboardingComplete, 'true');
    } catch {
      // Continue even if local storage write fails to avoid blocking entry.
    }
    router.replace('/(drawer)/(tabs)/home');
  };

  const next = () => {
    if (index < SLIDES.length - 1) {
      listRef.current?.scrollToIndex({ index: index + 1, animated: true });
    } else {
      finish();
    }
  };

  return (
    <View style={[styles.root, { backgroundColor: c.background }]}>
      <View style={[styles.topBar, { paddingTop: insets.top + 12 }]}>
        <View style={styles.brandRow}>
          <View style={[styles.brandDot, { backgroundColor: c.tint }]} />
          <Text style={[styles.brand, { color: c.text, fontFamily: Font.bold }]}>
            {COMPANY.appDisplayName}
          </Text>
        </View>
        <Pressable onPress={finish} hitSlop={16} style={[styles.skipBtn, { backgroundColor: c.badgeBg }]}>
          <Text style={[styles.skip, { color: c.tint, fontFamily: Font.semi }]}>Skip</Text>
        </Pressable>
      </View>

      <FlatList
        ref={listRef}
        data={SLIDES}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.key}
        getItemLayout={(_, i) => ({ length: W, offset: W * i, index: i })}
        onScroll={onScroll}
        scrollEventThrottle={16}
        renderItem={({ item }) => (
          <View style={{ width: W, paddingHorizontal: 24 }}>
            <Animated.View entering={FadeIn.duration(500)}>
              <LinearGradient
                colors={item.gradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.gradientCard}>
                <Animated.View entering={FadeInDown.delay(150).duration(500)} style={[styles.iconCircle, { backgroundColor: item.iconBg }]}>
                  <MaterialIcons name={item.icon} size={40} color={item.iconColor} />
                </Animated.View>
                <View style={styles.featureChips}>
                  {item.features.map((f: string, fi: number) => (
                    <Animated.View
                      key={f}
                      entering={SlideInRight.delay(300 + fi * 100).duration(400)}
                      style={[styles.featureChip, { backgroundColor: 'rgba(255,255,255,0.7)' }]}>
                      <MaterialIcons name="check-circle" size={14} color={item.iconColor} />
                      <Text style={[styles.featureText, { color: '#1e293b', fontFamily: Font.medium }]}>{f}</Text>
                    </Animated.View>
                  ))}
                </View>
              </LinearGradient>

              <Animated.View entering={FadeInUp.delay(200).duration(500)} style={styles.textBlock}>
                <Text style={[styles.slideTitle, { color: c.textSecondary, fontFamily: Font.medium }]}>
                  {item.title}
                </Text>
                <Text style={[styles.slideHighlight, { color: c.text, fontFamily: Font.displayBold }]}>
                  {item.highlight}
                </Text>
                <Text style={[styles.body, { color: c.textSecondary, fontFamily: Font.body }]}>
                  {item.body}
                </Text>
              </Animated.View>
            </Animated.View>
          </View>
        )}
      />

      <View style={[styles.footer, { paddingBottom: insets.bottom + 20 }]}>
        <View style={styles.dots}>
          {SLIDES.map((s, i) => (
            <Animated.View
              key={s.key}
              style={[
                styles.dot,
                {
                  backgroundColor: i === index ? SLIDES[index].iconColor : c.border,
                  width: i === index ? 28 : 8,
                },
              ]}
            />
          ))}
        </View>
        <Pressable
          onPress={next}
          style={({ pressed }) => [
            styles.cta,
            { backgroundColor: SLIDES[index].iconColor, transform: [{ scale: pressed ? 0.97 : 1 }] },
          ]}>
          <Text style={[styles.ctaText, { fontFamily: Font.bold }]}>
            {index === SLIDES.length - 1 ? 'Get started' : 'Continue'}
          </Text>
          <MaterialIcons name={index === SLIDES.length - 1 ? 'arrow-forward' : 'east'} size={20} color="#fff" />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  topBar: {
    paddingHorizontal: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  brandDot: { width: 8, height: 8, borderRadius: 4 },
  brand: { fontSize: 17, letterSpacing: 0.3 },
  skipBtn: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20 },
  skip: { fontSize: 14 },
  gradientCard: {
    borderRadius: 28,
    padding: 28,
    minHeight: H * 0.38,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 20,
  },
  iconCircle: {
    width: 80,
    height: 80,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  featureChips: { gap: 8, alignItems: 'center' },
  featureChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  featureText: { fontSize: 13 },
  textBlock: { paddingTop: 28, paddingHorizontal: 4 },
  slideTitle: { fontSize: 16, letterSpacing: 0.5, marginBottom: 4 },
  slideHighlight: { fontSize: 36, lineHeight: 42, marginBottom: 12 },
  body: { fontSize: 16, lineHeight: 25 },
  footer: { paddingHorizontal: 24, gap: 20 },
  dots: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8 },
  dot: { height: 8, borderRadius: 4 },
  cta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 18,
    borderRadius: 16,
  },
  ctaText: { color: '#fff', fontSize: 17, letterSpacing: 0.3 },
});
