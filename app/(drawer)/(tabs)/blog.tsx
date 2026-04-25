import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BLOG_POSTS, type BlogPost } from '@/constants/blog-posts';
import { Font } from '@/constants/typography';
import { useAppColors } from '@/hooks/use-app-colors';

export default function BlogScreen() {
  const c = useAppColors();
  const insets = useSafeAreaInsets();
  const tabBarHeight = useBottomTabBarHeight();
  const [open, setOpen] = useState<BlogPost | null>(null);
  const featured = BLOG_POSTS[0];
  const rest = BLOG_POSTS.slice(1);

  return (
    <View style={{ flex: 1, backgroundColor: c.background }}>
      <ScrollView contentContainerStyle={[styles.list, { paddingBottom: tabBarHeight + 12 }]} showsVerticalScrollIndicator={false}>
        {/* Featured Hero */}
        <Animated.View entering={FadeInUp.duration(500)}>
          <Pressable onPress={() => setOpen(featured)} style={styles.featuredCard}>
            <Image source={featured.image} style={StyleSheet.absoluteFillObject} contentFit="cover" />
            <LinearGradient
              colors={['transparent', 'rgba(0,0,0,0.65)', 'rgba(0,0,0,0.9)']}
              style={StyleSheet.absoluteFill}
            />
            <View style={styles.featuredBadge}>
              <MaterialIcons name="star" size={12} color="#f59e0b" />
              <Text style={[styles.featuredBadgeText, { fontFamily: Font.bold }]}>Featured</Text>
            </View>
            <View style={styles.featuredInner}>
              <View style={[styles.tagChip, { backgroundColor: featured.tagColor + '33' }]}>
                <Text style={[styles.tagChipText, { color: '#fff', fontFamily: Font.bold }]}>{featured.tag}</Text>
              </View>
              <Text style={[styles.featuredTitle, { fontFamily: Font.displayBold }]}>{featured.title}</Text>
              <Text style={[styles.featuredExcerpt, { fontFamily: Font.medium }]}>{featured.excerpt}</Text>
              <View style={styles.featuredMeta}>
                <MaterialIcons name="schedule" size={14} color="rgba(255,255,255,0.7)" />
                <Text style={[styles.featuredMetaText, { fontFamily: Font.medium }]}>
                  {featured.date} · {featured.readMinutes} min read
                </Text>
              </View>
            </View>
          </Pressable>
        </Animated.View>

        {/* Article list */}
        <Text style={[styles.sectionTitle, { color: c.text, fontFamily: Font.displaySemi }]}>Latest articles</Text>
        {rest.map((post, i) => (
          <Animated.View key={post.id} entering={FadeInDown.delay(50 + i * 60).duration(420)}>
            <Pressable
              onPress={() => setOpen(post)}
              style={({ pressed }) => [
                styles.card,
                { backgroundColor: c.card, borderColor: c.border, transform: [{ scale: pressed ? 0.98 : 1 }] },
              ]}>
              <View style={styles.cardImageWrap}>
                <Image source={post.image} style={StyleSheet.absoluteFillObject} contentFit="cover" />
                <LinearGradient colors={['transparent', 'rgba(0,0,0,0.5)']} style={StyleSheet.absoluteFill} />
                <View style={[styles.cardTagOverlay, { backgroundColor: post.tagColor + '33' }]}>
                  <Text style={[styles.cardTagText, { fontFamily: Font.bold }]}>{post.tag}</Text>
                </View>
              </View>
              <View style={styles.cardBody}>
                <Text style={[styles.cardTitle, { color: c.text, fontFamily: Font.displaySemi }]}>{post.title}</Text>
                <Text style={[styles.cardExcerpt, { color: c.textSecondary, fontFamily: Font.medium }]} numberOfLines={2}>
                  {post.excerpt}
                </Text>
                <View style={styles.cardFooter}>
                  <View style={styles.cardMeta}>
                    <MaterialIcons name="schedule" size={13} color={c.textSecondary} />
                    <Text style={[styles.cardMetaText, { color: c.textSecondary, fontFamily: Font.medium }]}>
                      {post.readMinutes} min
                    </Text>
                  </View>
                  <View style={styles.readBadge}>
                    <Text style={[styles.readBadgeText, { color: c.tint, fontFamily: Font.bold }]}>Read</Text>
                    <MaterialIcons name="east" size={14} color={c.tint} />
                  </View>
                </View>
              </View>
            </Pressable>
          </Animated.View>
        ))}
      </ScrollView>

      {/* Article Modal */}
      <Modal visible={!!open} animationType="slide" transparent onRequestClose={() => setOpen(null)}>
        <View style={[styles.modalBackdrop, { backgroundColor: c.overlay }]}>
          <Pressable style={StyleSheet.absoluteFill} onPress={() => setOpen(null)} />
          <View style={[styles.sheet, { backgroundColor: c.background }]}>
            <View style={[styles.sheetHandle, { backgroundColor: c.border }]} />
            {open && (
              <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
                <View style={styles.sheetImgWrap}>
                  <Image source={open.image} style={StyleSheet.absoluteFillObject} contentFit="cover" />
                  <LinearGradient
                    colors={['transparent', c.background]}
                    style={styles.sheetImgGrad}
                  />
                  <Pressable
                    onPress={() => setOpen(null)}
                    style={[styles.sheetCloseBtn, { top: insets.top + 8 }]}>
                    <MaterialIcons name="close" size={22} color="#fff" />
                  </Pressable>
                </View>
                <View style={styles.sheetPad}>
                  <View style={[styles.tagChipDark, { backgroundColor: open.tagColor + '18' }]}>
                    <Text style={[styles.tagChipDarkText, { color: open.tagColor, fontFamily: Font.bold }]}>{open.tag}</Text>
                  </View>
                  <Text style={[styles.sheetTitle, { color: c.text, fontFamily: Font.displayBold }]}>{open.title}</Text>
                  <View style={styles.sheetMeta}>
                    <MaterialIcons name="calendar-today" size={14} color={c.textSecondary} />
                    <Text style={[styles.sheetMetaText, { color: c.textSecondary, fontFamily: Font.medium }]}>{open.date}</Text>
                    <MaterialIcons name="schedule" size={14} color={c.textSecondary} />
                    <Text style={[styles.sheetMetaText, { color: c.textSecondary, fontFamily: Font.medium }]}>{open.readMinutes} min read</Text>
                  </View>
                  <Text style={[styles.sheetBody, { color: c.textSecondary, fontFamily: Font.body }]}>{open.body}</Text>
                  <Pressable
                    onPress={() => setOpen(null)}
                    style={({ pressed }) => [styles.doneBtn, { backgroundColor: c.tint, opacity: pressed ? 0.9 : 1 }]}>
                    <Text style={[styles.doneBtnText, { fontFamily: Font.bold }]}>Done reading</Text>
                  </Pressable>
                </View>
              </ScrollView>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  list: { padding: 16, paddingBottom: 0 },
  featuredCard: { borderRadius: 24, overflow: 'hidden', height: 320, marginBottom: 20 },
  featuredBadge: { position: 'absolute', top: 16, left: 16, flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: 'rgba(0,0,0,0.5)', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8 },
  featuredBadgeText: { color: '#f59e0b', fontSize: 11, letterSpacing: 0.5, textTransform: 'uppercase' },
  featuredInner: { flex: 1, justifyContent: 'flex-end', padding: 20 },
  tagChip: { alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8, marginBottom: 10 },
  tagChipText: { fontSize: 11, letterSpacing: 0.5, textTransform: 'uppercase' },
  featuredTitle: { color: '#fff', fontSize: 24, lineHeight: 30, marginBottom: 8 },
  featuredExcerpt: { color: 'rgba(255,255,255,0.8)', fontSize: 14, lineHeight: 20, marginBottom: 12 },
  featuredMeta: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  featuredMetaText: { color: 'rgba(255,255,255,0.7)', fontSize: 12 },
  sectionTitle: { fontSize: 22, marginBottom: 14, marginTop: 4 },
  card: { borderRadius: 20, overflow: 'hidden', marginBottom: 14, borderWidth: StyleSheet.hairlineWidth },
  cardImageWrap: { height: 160, overflow: 'hidden' },
  cardTagOverlay: { position: 'absolute', bottom: 12, left: 12, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  cardTagText: { color: '#fff', fontSize: 11, letterSpacing: 0.5, textTransform: 'uppercase' },
  cardBody: { padding: 16 },
  cardTitle: { fontSize: 18, lineHeight: 24, marginBottom: 6 },
  cardExcerpt: { fontSize: 14, lineHeight: 20, marginBottom: 12 },
  cardFooter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  cardMeta: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  cardMetaText: { fontSize: 12 },
  readBadge: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  readBadgeText: { fontSize: 14 },
  modalBackdrop: { flex: 1, justifyContent: 'flex-end' },
  sheet: { maxHeight: '94%', borderTopLeftRadius: 24, borderTopRightRadius: 24, overflow: 'hidden' },
  sheetHandle: { width: 40, height: 4, borderRadius: 2, alignSelf: 'center', marginTop: 10, marginBottom: 4 },
  sheetImgWrap: { height: 260, overflow: 'hidden' },
  sheetImgGrad: { position: 'absolute', left: 0, right: 0, bottom: 0, height: 100 },
  sheetCloseBtn: { position: 'absolute', right: 16, width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(0,0,0,0.45)', alignItems: 'center', justifyContent: 'center' },
  sheetPad: { padding: 20, paddingBottom: 16 },
  tagChipDark: { alignSelf: 'flex-start', paddingHorizontal: 12, paddingVertical: 5, borderRadius: 8, marginBottom: 12 },
  tagChipDarkText: { fontSize: 12, letterSpacing: 0.5, textTransform: 'uppercase' },
  sheetTitle: { fontSize: 28, lineHeight: 34, marginBottom: 12 },
  sheetMeta: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 20 },
  sheetMetaText: { fontSize: 13 },
  sheetBody: { fontSize: 16, lineHeight: 28 },
  doneBtn: { marginTop: 28, paddingVertical: 16, borderRadius: 14, alignItems: 'center' },
  doneBtnText: { color: '#fff', fontSize: 16 },
});
