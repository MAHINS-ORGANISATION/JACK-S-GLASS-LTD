import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect, useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ScreenHeader } from '@/components/screen-header';
import { Font } from '@/constants/typography';
import { useProfile } from '@/context/profile-context';
import { useAppColors } from '@/hooks/use-app-colors';

const EMOJI_OPTIONS = ['🧑', '👩', '👨', '🧔', '👱', '🧓', '👴', '👵', '🧑‍💼', '🧑‍🔧', '🧑‍🎨', '🙋'];

export default function ProfileScreen() {
  const c = useAppColors();
  const insets = useSafeAreaInsets();
  const { profile, saveProfile, deleteProfile } = useProfile();
  const [emoji, setEmoji] = useState('🧑');
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [addressLine, setAddressLine] = useState('');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (profile) {
      setEmoji(profile.emoji || '🧑');
      setDisplayName(profile.displayName);
      setEmail(profile.email);
      setPhone(profile.phone ?? '');
      setCompany(profile.company ?? '');
      setAddressLine(profile.addressLine ?? '');
      setNotes(profile.notes ?? '');
    }
  }, [profile]);

  const onSave = async () => {
    if (!displayName.trim() || !email.trim()) {
      Alert.alert('Required', 'Please add at least your name and email.');
      return;
    }
    await saveProfile({
      emoji, displayName, email,
      phone: phone || undefined, company: company || undefined,
      addressLine: addressLine || undefined, notes: notes || undefined,
      id: profile?.id,
    });
    Alert.alert('Saved', 'Profile stored only on this device.');
  };

  const onDelete = () => {
    Alert.alert('Delete profile', 'Remove all profile data from this device?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete', style: 'destructive', onPress: async () => {
          await deleteProfile();
          setEmoji('🧑'); setDisplayName(''); setEmail('');
          setPhone(''); setCompany(''); setAddressLine(''); setNotes('');
        },
      },
    ]);
  };

  return (
    <KeyboardAvoidingView
      style={[styles.root, { backgroundColor: c.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 84 : 0}>
      <ScreenHeader title="Profile" />
      <ScrollView
        contentContainerStyle={[styles.scroll, { paddingBottom: insets.bottom + 16 }]}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        showsVerticalScrollIndicator={false}>
        {/* Avatar Card */}
        <Animated.View entering={FadeInDown.duration(400)}>
          <View style={[styles.avatarCard, { backgroundColor: c.card, borderColor: c.border }]}>
            <View style={[styles.avatarCircle, { backgroundColor: c.badgeBg }]}>
              <Text style={styles.avatarEmoji}>{emoji}</Text>
            </View>
            <Text style={[styles.avatarName, { color: c.text, fontFamily: Font.displaySemi }]}>
              {displayName.trim() || 'Your name'}
            </Text>
            <Text style={[styles.avatarSub, { color: c.textSecondary, fontFamily: Font.medium }]}>
              Stored locally — never uploaded
            </Text>
          </View>
        </Animated.View>

        {/* Emoji Picker */}
        <Animated.View entering={FadeInDown.delay(80).duration(400)}>
          <View style={[styles.section, { backgroundColor: c.card, borderColor: c.border }]}>
            <Text style={[styles.sectionLabel, { color: c.textSecondary, fontFamily: Font.semi }]}>CHOOSE AVATAR</Text>
            <View style={styles.emojiRow}>
              {EMOJI_OPTIONS.map((e) => (
                <Pressable
                  key={e}
                  onPress={() => setEmoji(e)}
                  style={[styles.emojiCell, { borderColor: emoji === e ? c.tint : c.inputBorder, backgroundColor: emoji === e ? c.badgeBg : c.inputBg }]}>
                  <Text style={styles.emojiText}>{e}</Text>
                </Pressable>
              ))}
            </View>
          </View>
        </Animated.View>

        {/* Form Fields */}
        <Animated.View entering={FadeInDown.delay(150).duration(400)}>
          <View style={[styles.section, { backgroundColor: c.card, borderColor: c.border }]}>
            <Text style={[styles.sectionLabel, { color: c.textSecondary, fontFamily: Font.semi }]}>PERSONAL INFO</Text>
            <FormField label="Display name" icon="person" value={displayName} onChangeText={setDisplayName} c={c} required />
            <FormField label="Email" icon="email" value={email} onChangeText={setEmail} c={c} keyboardType="email-address" required />
            <FormField label="Phone" icon="phone" value={phone} onChangeText={setPhone} c={c} keyboardType="phone-pad" />
            <FormField label="Company" icon="business" value={company} onChangeText={setCompany} c={c} />
            <FormField label="Address" icon="location-on" value={addressLine} onChangeText={setAddressLine} c={c} />
            <Text style={[styles.fieldLabel, { color: c.textSecondary, fontFamily: Font.semi }]}>NOTES</Text>
            <View style={[styles.inputRow, { backgroundColor: c.inputBg, borderColor: c.inputBorder }]}>
              <MaterialIcons name="notes" size={20} color={c.textSecondary} style={styles.inputIcon} />
              <TextInput
                value={notes} onChangeText={setNotes}
                placeholder="Optional context for your orders"
                placeholderTextColor={c.textSecondary}
                multiline
                style={[styles.input, styles.multiline, { color: c.text, fontFamily: Font.body }]}
              />
            </View>
          </View>
        </Animated.View>

        {/* Actions */}
        <Animated.View entering={FadeInDown.delay(220).duration(400)}>
          <Pressable onPress={onSave} style={({ pressed }) => [styles.saveBtn, { opacity: pressed ? 0.9 : 1 }]}>
            <LinearGradient colors={['#0d9488', '#0f766e']} style={StyleSheet.absoluteFill} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} />
            <MaterialIcons name="save" size={20} color="#fff" />
            <Text style={[styles.saveBtnText, { fontFamily: Font.bold }]}>Save profile</Text>
          </Pressable>
          {profile && (
            <Pressable onPress={onDelete} style={[styles.deleteBtn, { borderColor: c.danger }]}>
              <MaterialIcons name="delete-outline" size={20} color={c.danger} />
              <Text style={[styles.deleteBtnText, { color: c.danger, fontFamily: Font.semi }]}>Delete profile</Text>
            </Pressable>
          )}
        </Animated.View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function FormField({
  label, icon, value, onChangeText, c, keyboardType, required,
}: {
  label: string; icon: keyof typeof MaterialIcons.glyphMap; value: string; onChangeText: (t: string) => void;
  c: ReturnType<typeof useAppColors>; keyboardType?: 'default' | 'email-address' | 'phone-pad'; required?: boolean;
}) {
  return (
    <>
      <Text style={[styles.fieldLabel, { color: c.textSecondary, fontFamily: Font.semi }]}>
        {label.toUpperCase()}{required ? ' *' : ''}
      </Text>
      <View style={[styles.inputRow, { backgroundColor: c.inputBg, borderColor: c.inputBorder }]}>
        <MaterialIcons name={icon} size={20} color={c.textSecondary} style={styles.inputIcon} />
        <TextInput
          value={value} onChangeText={onChangeText}
          placeholderTextColor={c.textSecondary}
          keyboardType={keyboardType}
          autoCapitalize={keyboardType === 'email-address' ? 'none' : 'sentences'}
          style={[styles.input, { color: c.text, fontFamily: Font.body }]}
        />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { padding: 16, paddingBottom: 16 },
  avatarCard: { alignItems: 'center', padding: 24, borderRadius: 20, borderWidth: StyleSheet.hairlineWidth, marginBottom: 14 },
  avatarCircle: { width: 80, height: 80, borderRadius: 24, alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  avatarEmoji: { fontSize: 40 },
  avatarName: { fontSize: 22, marginBottom: 4 },
  avatarSub: { fontSize: 13 },
  section: { borderRadius: 18, borderWidth: StyleSheet.hairlineWidth, padding: 18, marginBottom: 14 },
  sectionLabel: { fontSize: 11, letterSpacing: 1.2, marginBottom: 14 },
  emojiRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  emojiCell: { width: 48, height: 48, borderRadius: 14, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center' },
  emojiText: { fontSize: 24 },
  fieldLabel: { fontSize: 11, letterSpacing: 1, marginBottom: 8, marginTop: 4 },
  inputRow: { flexDirection: 'row', alignItems: 'center', borderRadius: 14, borderWidth: 1, marginBottom: 10 },
  inputIcon: { marginLeft: 14 },
  input: { flex: 1, paddingHorizontal: 12, paddingVertical: 14, fontSize: 15 },
  multiline: { minHeight: 80, textAlignVertical: 'top' },
  saveBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingVertical: 16, borderRadius: 16, overflow: 'hidden' },
  saveBtnText: { color: '#fff', fontSize: 16 },
  deleteBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 10, paddingVertical: 14, borderRadius: 14, borderWidth: 1.5 },
  deleteBtnText: { fontSize: 15 },
});
