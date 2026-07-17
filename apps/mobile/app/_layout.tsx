import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import 'react-native-reanimated';

import { AuthProvider } from '@/contexts/AuthContext';

export { ErrorBoundary } from 'expo-router';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  useEffect(() => {
    if (error) throw error;
  }, [error]);

  useEffect(() => {
    if (loaded) SplashScreen.hideAsync();
  }, [loaded]);

  if (!loaded) return null;

  return (
    <AuthProvider>
      <Stack screenOptions={{ headerBackTitle: 'Back' }}>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
        <Stack.Screen name="(teen)" options={{ headerShown: false }} />
        <Stack.Screen name="(parent)" options={{ headerShown: false }} />
        <Stack.Screen name="crisis" options={{ title: 'Crisis resources' }} />
        <Stack.Screen name="article/[slug]" options={{ title: 'Article' }} />
        <Stack.Screen name="privacy" options={{ title: 'Privacy & visibility' }} />
        <Stack.Screen name="legal/privacy-policy" options={{ title: 'Privacy policy' }} />
        <Stack.Screen name="legal/terms" options={{ title: 'Terms of use' }} />
        <Stack.Screen name="legal/parental-consent" options={{ title: 'Parental consent' }} />
      </Stack>
    </AuthProvider>
  );
}
