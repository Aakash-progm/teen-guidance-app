import { Stack } from 'expo-router';

export default function AuthLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="welcome" />
      <Stack.Screen name="sign-in" />
      <Stack.Screen name="sign-up" />
      <Stack.Screen name="role-select" />
      <Stack.Screen name="teen-onboarding" />
      <Stack.Screen name="parent-onboarding" />
      <Stack.Screen name="link-parent" options={{ title: 'Link a parent' }} />
    </Stack>
  );
}
