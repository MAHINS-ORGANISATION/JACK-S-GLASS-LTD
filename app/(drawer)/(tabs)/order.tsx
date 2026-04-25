import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ORDER_SERVICE_CATEGORIES, ORDER_CATEGORY_ICONS } from '@/constants/services';
import { Font } from '@/constants/typography';
import { useProfile } from '@/context/profile-context';
import { useAppColors } from '@/hooks/use-app-colors';
import { generateAndShareOrderPdf, type OrderPayload } from '@/lib/order-pdf';

type StepDef = { key: string; label: string; icon: keyof typeof MaterialIcons.glyphMap };
const STEPS: StepDef[] = [
  { key: 'service', label: 'Service', icon: 'category' },
  { key: 'details', label: 'Details', icon: 'description' },
  { key: 'schedule', label: 'Schedule', icon: 'event' },
  { key: 'review', label: 'Review', icon: 'fact-check' },
];

const emptyOrder = (): OrderPayload => ({
  serviceCategory: ORDER_SERVICE_CATEGORIES[0],
  productDescription: '',
  specifications: '',
  quantity: '',
  timeline: '',
  additionalNotes: '',
});

type ColorsT = ReturnType<typeof useAppColors>;

export default function OrderScreen() {
  const c = useAppColors();
  const tabBarHeight = useBottomTabBarHeight();
  const insets = useSafeAreaInsets();
  const { profile } = useProfile();
  const [step, setStep] = useState(0);
  const [order, setOrder] = useState<OrderPayload>(emptyOrder);
  const [pdfLoading, setPdfLoading] = useState(false);

  const update = useCallback((patch: Partial<OrderPayload>) => {
    setOrder((o) => ({ ...o, ...patch }));
  }, []);

  const canNext = () => {
    if (step === 0) return order.serviceCategory.length > 0 && order.productDescription.trim().length > 3;
    if (step === 1) return order.specifications.trim().length > 2 && order.quantity.trim().length > 0;
    if (step === 2) return order.timeline.trim().length > 0;
    return true;
  };

  const confirmOrder = async () => {
    if (!profile || !profile.displayName.trim() || !profile.email.trim()) {
      Alert.alert(
        'Profile required',
        'Create a local profile so your PDF includes contact details. Nothing is uploaded.',
        [
          { text: 'Not now', style: 'cancel' },
          { text: 'Create profile', onPress: () => router.push('/(drawer)/profile') },
        ],
      );
      return;
    }
    setPdfLoading(true);
    try {
      await generateAndShareOrderPdf(order, profile);
      setOrder(emptyOrder());
      setStep(0);
      router.replace('/(drawer)/(tabs)/contact');
    } catch (e: unknown) {
      Alert.alert('Error', `PDF failed: ${e instanceof Error ? e.message : 'Unknown'}`);
    } finally {
      setPdfLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={[styles.root, { backgroundColor: c.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 96 : 0}>
      {/* Premium Stepper */}
      <View style={[styles.stepper, { backgroundColor: c.card, borderBottomColor: c.border }]}>
        {STEPS.map((s, i) => {
          const done = i < step;
          const active = i === step;
          const dotColor = done ? c.tint : active ? c.tint : c.border;
          return (
            <View key={s.key} style={styles.stepItem}>
              {i > 0 && (
                <View style={[styles.stepLine, { backgroundColor: done ? c.tint : c.border }]} />
              )}
              <View style={[styles.stepDot, { backgroundColor: dotColor, borderColor: active ? c.tintSecondary : dotColor }]}>
                {done ? (
                  <MaterialIcons name="check" size={14} color="#fff" />
                ) : (
                  <MaterialIcons name={s.icon} size={14} color={active ? '#fff' : c.textSecondary} />
                )}
              </View>
              <Text style={[styles.stepLabel, { color: active ? c.text : c.textSecondary, fontFamily: active ? Font.bold : Font.medium }]}>
                {s.label}
              </Text>
            </View>
          );
        })}
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: tabBarHeight + 20 }]}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        showsVerticalScrollIndicator={false}>
        <Animated.View key={step} entering={FadeIn.duration(280)}>
          {step === 0 && <StepService order={order} onChange={update} c={c} />}
          {step === 1 && <StepDetails order={order} onChange={update} c={c} />}
          {step === 2 && <StepSchedule order={order} onChange={update} c={c} />}
          {step === 3 && <StepReview order={order} c={c} profile={profile} />}
        </Animated.View>
      </ScrollView>

      {/* Footer */}
      <View
        style={[
          styles.footer,
          { backgroundColor: c.card, borderTopColor: c.border, paddingBottom: insets.bottom + 10 },
        ]}>
        {step > 0 && (
          <Pressable onPress={() => setStep((s) => Math.max(0, s - 1))} style={[styles.backBtn, { borderColor: c.border }]}>
            <MaterialIcons name="west" size={20} color={c.text} />
          </Pressable>
        )}
        {step < STEPS.length - 1 ? (
          <Pressable
            disabled={!canNext()}
            onPress={() => canNext() && setStep((s) => s + 1)}
            style={[styles.mainBtn, { opacity: canNext() ? 1 : 0.5 }]}>
            <LinearGradient colors={['#0d9488', '#0f766e']} style={StyleSheet.absoluteFill} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} />
            <Text style={[styles.mainBtnText, { fontFamily: Font.bold }]}>Continue</Text>
            <MaterialIcons name="east" size={20} color="#fff" />
          </Pressable>
        ) : (
          <Pressable disabled={pdfLoading} onPress={confirmOrder} style={[styles.mainBtn, { opacity: pdfLoading ? 0.7 : 1 }]}>
            <LinearGradient colors={['#0d9488', '#065f46']} style={StyleSheet.absoluteFill} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} />
            {pdfLoading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <>
                <MaterialIcons name="picture-as-pdf" size={20} color="#fff" />
                <Text style={[styles.mainBtnText, { fontFamily: Font.bold }]}>Confirm & export PDF</Text>
              </>
            )}
          </Pressable>
        )}
      </View>
    </KeyboardAvoidingView>
  );
}

function SectionCard({ children, c }: { children: React.ReactNode; c: ColorsT }) {
  return <View style={[styles.sectionCard, { backgroundColor: c.card, borderColor: c.border }]}>{children}</View>;
}

function InputField({
  label, value, onChangeText, placeholder, c, multiline, icon, keyboardType,
}: {
  label: string; value: string; onChangeText: (t: string) => void; placeholder: string; c: ColorsT; multiline?: boolean; icon?: keyof typeof MaterialIcons.glyphMap; keyboardType?: 'default';
}) {
  return (
    <View style={styles.fieldWrap}>
      <Text style={[styles.fieldLabel, { color: c.textSecondary, fontFamily: Font.semi }]}>{label}</Text>
      <View style={[styles.inputRow, { backgroundColor: c.inputBg, borderColor: c.inputBorder }]}>
        {icon && <MaterialIcons name={icon} size={20} color={c.textSecondary} style={styles.inputIcon} />}
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={c.textSecondary}
          multiline={multiline}
          style={[styles.input, multiline && styles.multiline, { color: c.text, fontFamily: Font.body }]}
        />
      </View>
    </View>
  );
}

function StepService({ order, onChange, c }: { order: OrderPayload; onChange: (p: Partial<OrderPayload>) => void; c: ColorsT }) {
  return (
    <Animated.View entering={FadeInDown.delay(50).duration(400)}>
      <Text style={[styles.stepTitle, { color: c.text, fontFamily: Font.displayBold }]}>What should{'\n'}we prepare?</Text>
      <Text style={[styles.stepHint, { color: c.textSecondary, fontFamily: Font.medium }]}>
        Select the closest service category, then describe the job.
      </Text>
      <SectionCard c={c}>
        <Text style={[styles.cardLabel, { color: c.textSecondary, fontFamily: Font.semi }]}>SERVICE CATEGORY</Text>
        <View style={styles.catGrid}>
          {ORDER_SERVICE_CATEGORIES.map((cat) => {
            const sel = order.serviceCategory === cat;
            const iconName = (ORDER_CATEGORY_ICONS[cat] || 'more-horiz') as keyof typeof MaterialIcons.glyphMap;
            return (
              <Pressable
                key={cat}
                onPress={() => onChange({ serviceCategory: cat })}
                style={[styles.catItem, { borderColor: sel ? c.tint : c.inputBorder, backgroundColor: sel ? c.badgeBg : c.inputBg }]}>
                <MaterialIcons name={iconName} size={20} color={sel ? c.tint : c.textSecondary} />
                <Text style={[styles.catText, { color: sel ? c.tint : c.text, fontFamily: sel ? Font.bold : Font.medium }]}>{cat}</Text>
              </Pressable>
            );
          })}
        </View>
      </SectionCard>
      <SectionCard c={c}>
        <InputField label="JOB DESCRIPTION" value={order.productDescription} onChangeText={(t) => onChange({ productDescription: t })} placeholder="e.g. Toughened panel for a walk-in shower opening…" c={c} multiline icon="edit" />
      </SectionCard>
    </Animated.View>
  );
}

function StepDetails({ order, onChange, c }: { order: OrderPayload; onChange: (p: Partial<OrderPayload>) => void; c: ColorsT }) {
  return (
    <Animated.View entering={FadeInDown.delay(50).duration(400)}>
      <Text style={[styles.stepTitle, { color: c.text, fontFamily: Font.displayBold }]}>Specifications</Text>
      <Text style={[styles.stepHint, { color: c.textSecondary, fontFamily: Font.medium }]}>
        Dimensions, finishes, and quantities help us prepare accurately.
      </Text>
      <SectionCard c={c}>
        <InputField label="DIMENSIONS & FINISHES" value={order.specifications} onChangeText={(t) => onChange({ specifications: t })} placeholder="Measurements in mm, glass type, tile format…" c={c} multiline icon="straighten" />
        <InputField label="QUANTITY / SCOPE" value={order.quantity} onChangeText={(t) => onChange({ quantity: t })} placeholder="e.g. 2 panels, 12 linear metres of skirting…" c={c} icon="inventory-2" />
      </SectionCard>
    </Animated.View>
  );
}

function StepSchedule({ order, onChange, c }: { order: OrderPayload; onChange: (p: Partial<OrderPayload>) => void; c: ColorsT }) {
  return (
    <Animated.View entering={FadeInDown.delay(50).duration(400)}>
      <Text style={[styles.stepTitle, { color: c.text, fontFamily: Font.displayBold }]}>Timeline & notes</Text>
      <Text style={[styles.stepHint, { color: c.textSecondary, fontFamily: Font.medium }]}>
        When do you need the work completed?
      </Text>
      <SectionCard c={c}>
        <InputField label="TARGET DATE / SITE WEEK" value={order.timeline} onChangeText={(t) => onChange({ timeline: t })} placeholder="e.g. Week commencing 12 May…" c={c} icon="event" />
        <InputField label="ADDITIONAL NOTES (OPTIONAL)" value={order.additionalNotes} onChangeText={(t) => onChange({ additionalNotes: t })} placeholder="Access, parking, drawing references…" c={c} multiline icon="notes" />
      </SectionCard>
    </Animated.View>
  );
}

function StepReview({ order, c, profile }: { order: OrderPayload; c: ColorsT; profile: ReturnType<typeof useProfile>['profile'] }) {
  const rows: [string, string, keyof typeof MaterialIcons.glyphMap][] = [
    ['Category', order.serviceCategory, 'category'],
    ['Description', order.productDescription, 'description'],
    ['Specifications', order.specifications, 'straighten'],
    ['Quantity', order.quantity, 'inventory-2'],
    ['Timeline', order.timeline, 'event'],
    ['Notes', order.additionalNotes || '—', 'notes'],
  ];

  return (
    <Animated.View entering={FadeInDown.delay(50).duration(400)}>
      <Text style={[styles.stepTitle, { color: c.text, fontFamily: Font.displayBold }]}>Review order</Text>
      <Text style={[styles.stepHint, { color: c.textSecondary, fontFamily: Font.medium }]}>
        Confirming generates a PDF with company details, this summary, and your profile — then opens Contact.
      </Text>
      <SectionCard c={c}>
        <Text style={[styles.cardLabel, { color: c.textSecondary, fontFamily: Font.semi }]}>ORDER SUMMARY</Text>
        {rows.map(([k, v, icon]) => (
          <View key={k} style={[styles.reviewRow, { borderBottomColor: c.border }]}>
            <View style={styles.reviewIconWrap}>
              <MaterialIcons name={icon} size={18} color={c.tint} />
            </View>
            <View style={styles.reviewTextWrap}>
              <Text style={[styles.reviewKey, { color: c.textSecondary, fontFamily: Font.semi }]}>{k}</Text>
              <Text style={[styles.reviewVal, { color: c.text, fontFamily: Font.medium }]}>{v}</Text>
            </View>
          </View>
        ))}
      </SectionCard>
      <View style={[styles.profileBanner, { backgroundColor: profile?.email ? `${c.tint}12` : `${c.danger}12`, borderColor: c.border }]}>
        <MaterialIcons name={profile?.email ? 'verified' : 'warning'} size={24} color={profile?.email ? c.tint : c.danger} />
        <View style={{ flex: 1 }}>
          <Text style={[styles.profileBannerTitle, { color: c.text, fontFamily: Font.semi }]}>
            {profile?.email ? 'Profile linked' : 'No profile found'}
          </Text>
          <Text style={[styles.profileBannerSub, { color: c.textSecondary, fontFamily: Font.medium }]}>
            {profile?.email ? `${profile.displayName} · ${profile.email}` : 'Create a profile to include your details in the PDF.'}
          </Text>
        </View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  stepper: { flexDirection: 'row', paddingHorizontal: 8, paddingVertical: 14, borderBottomWidth: StyleSheet.hairlineWidth },
  stepItem: { flex: 1, alignItems: 'center', position: 'relative' },
  stepLine: { position: 'absolute', top: 14, left: -20, right: 20, height: 2, zIndex: -1 },
  stepDot: { width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center', borderWidth: 2, marginBottom: 6 },
  stepLabel: { fontSize: 10, textAlign: 'center' },
  scroll: { flex: 1 },
  scrollContent: { padding: 20, paddingBottom: 20 },
  stepTitle: { fontSize: 28, lineHeight: 34, marginBottom: 8 },
  stepHint: { fontSize: 15, lineHeight: 22, marginBottom: 20 },
  sectionCard: { borderRadius: 18, borderWidth: StyleSheet.hairlineWidth, padding: 18, marginBottom: 14 },
  cardLabel: { fontSize: 11, letterSpacing: 1.2, marginBottom: 14 },
  catGrid: { gap: 8 },
  catItem: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 14, paddingHorizontal: 14, borderRadius: 14, borderWidth: 1.5 },
  catText: { fontSize: 14, flex: 1 },
  fieldWrap: { marginBottom: 16 },
  fieldLabel: { fontSize: 11, letterSpacing: 1.2, marginBottom: 8 },
  inputRow: { flexDirection: 'row', alignItems: 'flex-start', borderRadius: 14, borderWidth: 1 },
  inputIcon: { marginTop: 14, marginLeft: 14 },
  input: { flex: 1, paddingHorizontal: 14, paddingVertical: 14, fontSize: 15 },
  multiline: { minHeight: 110, textAlignVertical: 'top' },
  reviewRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 12, paddingVertical: 14, borderBottomWidth: StyleSheet.hairlineWidth },
  reviewIconWrap: { width: 36, height: 36, borderRadius: 10, backgroundColor: 'rgba(13,148,136,0.08)', alignItems: 'center', justifyContent: 'center', marginTop: 2 },
  reviewTextWrap: { flex: 1 },
  reviewKey: { fontSize: 11, letterSpacing: 0.5, marginBottom: 4 },
  reviewVal: { fontSize: 15, lineHeight: 21 },
  profileBanner: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16, borderRadius: 16, borderWidth: StyleSheet.hairlineWidth },
  profileBannerTitle: { fontSize: 15, marginBottom: 2 },
  profileBannerSub: { fontSize: 13, lineHeight: 18 },
  footer: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, paddingVertical: 14, borderTopWidth: StyleSheet.hairlineWidth },
  backBtn: { width: 50, height: 50, borderRadius: 14, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center' },
  mainBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingVertical: 16, borderRadius: 14, overflow: 'hidden' },
  mainBtnText: { color: '#fff', fontSize: 16 },
});
