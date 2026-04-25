import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React from 'react';
import { Dimensions, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';

import { BLOG_POSTS } from '@/constants/blog-posts';
import { COMPANY } from '@/constants/company';
import { AppImages } from '@/constants/images';
import { SERVICES } from '@/constants/services';
import { Font } from '@/constants/typography';
import { useAppColors } from '@/hooks/use-app-colors';

const { width: W } = Dimensions.get('window');
const QUICK_COLUMNS = W < 390 ? 2 : 4;
const QUICK_GAP = 10;
const QUICK_SIDE_PADDING = 32;
const QUICK_ITEM_WIDTH = (W - QUICK_SIDE_PADDING - QUICK_GAP * (QUICK_COLUMNS - 1)) / QUICK_COLUMNS;
const SERVICE_CARD_WIDTH = Math.min(Math.max(W * 0.58, 220), 360);

const QUICK_ACTIONS = [
  { key: 'order', icon: 'add-shopping-cart' as const, label: 'New order', color: '#0d9488', bg: 'rgba(13,148,136,0.1)', route: '/(drawer)/(tabs)/order' },
  { key: 'services', icon: 'auto-awesome' as const, label: 'Services', color: '#8b5cf6', bg: 'rgba(139,92,246,0.1)', route: '/(drawer)/(tabs)/services' },
  { key: 'blog', icon: 'menu-book' as const, label: 'Blog', color: '#f59e0b', bg: 'rgba(245,158,11,0.1)', route: '/(drawer)/(tabs)/blog' },
  { key: 'contact', icon: 'mail-outline' as const, label: 'Contact', color: '#059669', bg: 'rgba(5,150,105,0.1)', route: '/(drawer)/(tabs)/contact' },
];

const STATS = [
  { value: '15+', label: 'Years experience' },
  { value: '5K+', label: 'Projects delivered' },
  { value: '100%', label: 'Bespoke service' },
];

export default function HomeScreen() {
  const c = useAppColors();
  const tabBarHeight = useBottomTabBarHeight();
  const featuredBlog = BLOG_POSTS[0];

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: c.background }}
      contentContainerStyle={[styles.content, { paddingBottom: tabBarHeight + 12 }]}
      showsVerticalScrollIndicator={false}>
      {/* Hero */}
      <Animated.View entering={FadeInUp.duration(600)}>
        <View style={styles.hero}>
          <Image source={AppImages.heroHome} style={StyleSheet.absoluteFillObject} contentFit="cover" />
          <LinearGradient
            colors={['rgba(8,15,30,0.15)', 'rgba(8,15,30,0.75)', 'rgba(8,15,30,0.95)']}
            style={StyleSheet.absoluteFill}
          />
          <View style={styles.heroInner}>
            <View style={styles.heroBadge}>
              <View style={styles.heroBadgeDot} />
              <Text style={[styles.heroBadgeText, { fontFamily: Font.semi }]}>{COMPANY.legalName}</Text>
            </View>
            <Text style={[styles.heroTitle, { fontFamily: Font.displayBold }]}>
              Flat glass &{'\n'}ceramic tiles
            </Text>
            <Text style={[styles.heroSub, { fontFamily: Font.medium }]}>
              Shaped with intent. Delivered with precision.
            </Text>
            <View style={styles.heroBtns}>
              <Pressable
                onPress={() => router.push('/(drawer)/(tabs)/order')}
                style={({ pressed }) => [styles.heroBtn, { opacity: pressed ? 0.9 : 1 }]}>
                <LinearGradient colors={['#0d9488', '#0f766e']} style={StyleSheet.absoluteFill} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} />
                <MaterialIcons name="add-shopping-cart" size={18} color="#fff" />
                <Text style={[styles.heroBtnText, { fontFamily: Font.bold }]}>Place an order</Text>
              </Pressable>
              <Pressable
                onPress={() => router.push('/(drawer)/(tabs)/services')}
                style={styles.heroOutlineBtn}>
                <Text style={[styles.heroOutlineBtnText, { fontFamily: Font.semi }]}>View services</Text>
                <MaterialIcons name="east" size={16} color="#fff" />
              </Pressable>
            </View>
          </View>
        </View>
      </Animated.View>

      {/* Quick Actions */}
      <Animated.View entering={FadeInDown.delay(100).duration(500)}>
        <Text style={[styles.sectionLabel, { color: c.textSecondary, fontFamily: Font.semi }]}>QUICK ACTIONS</Text>
        <View style={styles.quickRow}>
          {QUICK_ACTIONS.map((a) => (
            <Pressable
              key={a.key}
              onPress={() => router.push(a.route as '/')}
              style={({ pressed }) => [
                styles.quickItem,
                { backgroundColor: c.card, borderColor: c.border, transform: [{ scale: pressed ? 0.96 : 1 }] },
              ]}>
              <View style={[styles.quickIcon, { backgroundColor: a.bg }]}>
                <MaterialIcons name={a.icon} size={22} color={a.color} />
              </View>
              <Text style={[styles.quickLabel, { color: c.text, fontFamily: Font.semi }]}>{a.label}</Text>
            </Pressable>
          ))}
        </View>
      </Animated.View>

      {/* Stats */}
      <Animated.View entering={FadeInDown.delay(200).duration(500)}>
        <LinearGradient
          colors={c.gradientHero as unknown as [string, string]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.statsBar}>
          {STATS.map((s, i) => (
            <View key={s.label} style={styles.statItem}>
              <Text style={[styles.statValue, { fontFamily: Font.displayBold }]}>{s.value}</Text>
              <Text style={[styles.statLabel, { fontFamily: Font.medium }]}>{s.label}</Text>
              {i < STATS.length - 1 && <View style={styles.statDivider} />}
            </View>
          ))}
        </LinearGradient>
      </Animated.View>

      {/* Featured Services */}
      <Animated.View entering={FadeInDown.delay(250).duration(500)}>
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: c.text, fontFamily: Font.displaySemi }]}>Featured services</Text>
          <Pressable onPress={() => router.push('/(drawer)/(tabs)/services')} style={styles.seeAll}>
            <Text style={[styles.seeAllText, { color: c.tint, fontFamily: Font.semi }]}>See all</Text>
            <MaterialIcons name="east" size={14} color={c.tint} />
          </Pressable>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.hScroll}>
          {SERVICES.slice(0, 4).map((s, i) => (
            <Animated.View key={s.id} entering={FadeInDown.delay(300 + i * 80).duration(450)}>
              <Pressable
                onPress={() => router.push('/(drawer)/(tabs)/services')}
                style={({ pressed }) => [styles.serviceCard, { transform: [{ scale: pressed ? 0.97 : 1 }] }]}>
                <Image source={s.image} style={StyleSheet.absoluteFillObject} contentFit="cover" />
                <LinearGradient
                  colors={['transparent', 'rgba(0,0,0,0.7)', 'rgba(0,0,0,0.92)']}
                  style={StyleSheet.absoluteFill}
                />
                <View style={styles.serviceCardInner}>
                  <View style={[styles.serviceTagChip, { backgroundColor: s.gradient[0] }]}>
                    <Text style={[styles.serviceTagText, { fontFamily: Font.bold }]}>{s.subtitle}</Text>
                  </View>
                  <Text style={[styles.serviceCardTitle, { fontFamily: Font.displaySemi }]}>{s.title}</Text>
                  <Text style={[styles.serviceCardDesc, { fontFamily: Font.medium }]} numberOfLines={2}>
                    {s.description}
                  </Text>
                </View>
              </Pressable>
            </Animated.View>
          ))}
        </ScrollView>
      </Animated.View>

      {/* Featured Blog */}
      <Animated.View entering={FadeInDown.delay(350).duration(500)}>
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: c.text, fontFamily: Font.displaySemi }]}>From the blog</Text>
          <Pressable onPress={() => router.push('/(drawer)/(tabs)/blog')} style={styles.seeAll}>
            <Text style={[styles.seeAllText, { color: c.tint, fontFamily: Font.semi }]}>All posts</Text>
            <MaterialIcons name="east" size={14} color={c.tint} />
          </Pressable>
        </View>
        <Pressable
          onPress={() => router.push('/(drawer)/(tabs)/blog')}
          style={[styles.blogHero, { backgroundColor: c.card, borderColor: c.border }]}>
          <Image source={featuredBlog.image} style={styles.blogHeroImg} contentFit="cover" />
          <View style={styles.blogHeroBody}>
            <View style={[styles.blogTag, { backgroundColor: featuredBlog.tagColor + '18' }]}>
              <Text style={[styles.blogTagText, { color: featuredBlog.tagColor, fontFamily: Font.bold }]}>
                {featuredBlog.tag}
              </Text>
            </View>
            <Text style={[styles.blogHeroTitle, { color: c.text, fontFamily: Font.displaySemi }]}>
              {featuredBlog.title}
            </Text>
            <Text style={[styles.blogHeroExcerpt, { color: c.textSecondary, fontFamily: Font.medium }]} numberOfLines={2}>
              {featuredBlog.excerpt}
            </Text>
            <View style={styles.blogMeta}>
              <MaterialIcons name="schedule" size={14} color={c.textSecondary} />
              <Text style={[styles.blogMetaText, { color: c.textSecondary, fontFamily: Font.medium }]}>
                {featuredBlog.readMinutes} min read
              </Text>
            </View>
          </View>
        </Pressable>
        {BLOG_POSTS.slice(1, 3).map((post) => (
          <Pressable
            key={post.id}
            onPress={() => router.push('/(drawer)/(tabs)/blog')}
            style={[styles.blogRow, { backgroundColor: c.card, borderColor: c.border }]}>
            <Image source={post.image} style={styles.blogRowImg} contentFit="cover" />
            <View style={styles.blogRowText}>
              <View style={[styles.blogTagSm, { backgroundColor: post.tagColor + '18' }]}>
                <Text style={[styles.blogTagSmText, { color: post.tagColor, fontFamily: Font.bold }]}>{post.tag}</Text>
              </View>
              <Text style={[styles.blogRowTitle, { color: c.text, fontFamily: Font.semi }]} numberOfLines={2}>
                {post.title}
              </Text>
              <Text style={[styles.blogRowMeta, { color: c.textSecondary, fontFamily: Font.medium }]}>
                {post.readMinutes} min read
              </Text>
            </View>
          </Pressable>
        ))}
      </Animated.View>

      {/* CTA Banner */}
      <Animated.View entering={FadeInDown.delay(400).duration(500)}>
        <Pressable onPress={() => router.push('/(drawer)/(tabs)/order')}>
          <LinearGradient
            colors={['#0d9488', '#0f766e', '#065f46']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.ctaBanner}>
            <View style={styles.ctaIcon}>
              <MaterialIcons name="description" size={28} color="#fff" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.ctaTitle, { fontFamily: Font.displaySemi }]}>Ready to order?</Text>
              <Text style={[styles.ctaBody, { fontFamily: Font.medium }]}>
                Start your professional order and get a PDF summary in minutes.
              </Text>
            </View>
            <MaterialIcons name="arrow-forward-ios" size={18} color="rgba(255,255,255,0.7)" />
          </LinearGradient>
        </Pressable>
      </Animated.View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { paddingBottom: 0 },
  hero: { height: 420, marginHorizontal: 16, marginTop: 8, borderRadius: 28, overflow: 'hidden' },
  heroInner: { flex: 1, justifyContent: 'flex-end', padding: 24 },
  heroBadge: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 },
  heroBadgeDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#5eead4' },
  heroBadgeText: { color: 'rgba(255,255,255,0.8)', fontSize: 11, letterSpacing: 1.5, textTransform: 'uppercase' },
  heroTitle: { color: '#fff', fontSize: 36, lineHeight: 42, marginBottom: 10 },
  heroSub: { color: 'rgba(255,255,255,0.8)', fontSize: 16, lineHeight: 24, marginBottom: 20 },
  heroBtns: { flexDirection: 'row', gap: 10, flexWrap: 'wrap' },
  heroBtn: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 20, paddingVertical: 14, borderRadius: 14, overflow: 'hidden' },
  heroBtnText: { color: '#fff', fontSize: 15 },
  heroOutlineBtn: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 20, paddingVertical: 14, borderRadius: 14, borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.35)' },
  heroOutlineBtnText: { color: '#fff', fontSize: 15 },
  sectionLabel: { fontSize: 11, letterSpacing: 1.5, marginHorizontal: 20, marginTop: 24, marginBottom: 12 },
  quickRow: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 16, gap: 10 },
  quickItem: { width: QUICK_ITEM_WIDTH, alignItems: 'center', paddingVertical: 16, borderRadius: 16, borderWidth: StyleSheet.hairlineWidth },
  quickIcon: { width: 44, height: 44, borderRadius: 14, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  quickLabel: { fontSize: 11, textAlign: 'center' },
  statsBar: { marginHorizontal: 16, marginTop: 20, borderRadius: 18, flexDirection: 'row', paddingVertical: 20, paddingHorizontal: 8, overflow: 'hidden' },
  statItem: { flex: 1, alignItems: 'center', position: 'relative' },
  statValue: { color: '#fff', fontSize: 24 },
  statLabel: { color: 'rgba(255,255,255,0.75)', fontSize: 11, marginTop: 4 },
  statDivider: { position: 'absolute', right: 0, top: 4, bottom: 4, width: 1, backgroundColor: 'rgba(255,255,255,0.15)' },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginHorizontal: 20, marginTop: 28, marginBottom: 14 },
  sectionTitle: { fontSize: 22 },
  seeAll: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  seeAllText: { fontSize: 14 },
  hScroll: { paddingLeft: 16, paddingRight: 8, gap: 12 },
  serviceCard: { width: SERVICE_CARD_WIDTH, height: 220, borderRadius: 20, overflow: 'hidden' },
  serviceCardInner: { flex: 1, justifyContent: 'flex-end', padding: 16 },
  serviceTagChip: { alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8, marginBottom: 8 },
  serviceTagText: { color: '#fff', fontSize: 10, letterSpacing: 0.5, textTransform: 'uppercase' },
  serviceCardTitle: { color: '#fff', fontSize: 18, lineHeight: 22, marginBottom: 4 },
  serviceCardDesc: { color: 'rgba(255,255,255,0.75)', fontSize: 12, lineHeight: 17 },
  blogHero: { marginHorizontal: 16, borderRadius: 20, overflow: 'hidden', borderWidth: StyleSheet.hairlineWidth },
  blogHeroImg: { height: 180, width: '100%' },
  blogHeroBody: { padding: 16 },
  blogTag: { alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8, marginBottom: 10 },
  blogTagText: { fontSize: 11, letterSpacing: 0.5, textTransform: 'uppercase' },
  blogHeroTitle: { fontSize: 20, lineHeight: 26, marginBottom: 8 },
  blogHeroExcerpt: { fontSize: 14, lineHeight: 21, marginBottom: 10 },
  blogMeta: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  blogMetaText: { fontSize: 12 },
  blogRow: { marginHorizontal: 16, marginTop: 10, borderRadius: 16, overflow: 'hidden', flexDirection: 'row', borderWidth: StyleSheet.hairlineWidth },
  blogRowImg: { width: 100, height: 100 },
  blogRowText: { flex: 1, padding: 12, justifyContent: 'center' },
  blogTagSm: { alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6, marginBottom: 6 },
  blogTagSmText: { fontSize: 9, letterSpacing: 0.5, textTransform: 'uppercase' },
  blogRowTitle: { fontSize: 14, lineHeight: 19, marginBottom: 4 },
  blogRowMeta: { fontSize: 11 },
  ctaBanner: { marginHorizontal: 16, marginTop: 24, borderRadius: 20, padding: 20, flexDirection: 'row', alignItems: 'center', gap: 14, overflow: 'hidden' },
  ctaIcon: { width: 52, height: 52, borderRadius: 16, backgroundColor: 'rgba(255,255,255,0.15)', alignItems: 'center', justifyContent: 'center' },
  ctaTitle: { color: '#fff', fontSize: 18, marginBottom: 4 },
  ctaBody: { color: 'rgba(255,255,255,0.8)', fontSize: 13, lineHeight: 18 },
});
