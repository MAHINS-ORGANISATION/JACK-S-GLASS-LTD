import AsyncStorage from '@react-native-async-storage/async-storage';
import { Redirect } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';

import { useAppColors } from '@/hooks/use-app-colors';
import { STORAGE_KEYS } from '@/lib/storage-keys';

export default function IndexGate() {
  const c = useAppColors();
  const [ready, setReady] = useState(false);
  const [onboarded, setOnboarded] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEYS.onboardingComplete)
      .then((v) => {
        setOnboarded(v === 'true');
      })
      .catch(() => {
        setOnboarded(false);
      })
      .finally(() => {
        setReady(true);
      });
  }, []);

  if (!ready) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: c.background }}>
        <ActivityIndicator size="large" color={c.tint} />
      </View>
    );
  }

  if (!onboarded) {
    return <Redirect href="/onboarding" />;
  }

  return <Redirect href="/(drawer)/(tabs)/home" />;
}
