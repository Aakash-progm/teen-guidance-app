import { router } from 'expo-router';
import { Pressable, StyleSheet } from 'react-native';

import { Card, Screen, Subtitle, Title } from '@/components/ui';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';

export default function RoleSelectScreen() {
  const scheme = useColorScheme() ?? 'light';

  return (
    <Screen>
      <Title>Who is signing up?</Title>
      <Subtitle>We will tailor the experience to your role. You can link accounts later.</Subtitle>

      <Pressable
        accessibilityRole="button"
        onPress={() => router.push('/(auth)/teen-onboarding')}
        style={({ pressed }) => [{ opacity: pressed ? 0.9 : 1 }]}
      >
        <Card style={styles.card}>
          <Title>I am a teen</Title>
          <Subtitle>Explore guides, paths, and ask questions privately.</Subtitle>
        </Card>
      </Pressable>

      <Pressable
        accessibilityRole="button"
        onPress={() => router.push('/(auth)/parent-onboarding')}
        style={({ pressed }) => [{ opacity: pressed ? 0.9 : 1 }]}
      >
        <Card style={[styles.card, { borderColor: Colors[scheme].primary }]}>
          <Title>I am a parent</Title>
          <Subtitle>Get conversation starters and see only what your teen chooses to share.</Subtitle>
        </Card>
      </Pressable>
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: { marginTop: 16 },
});
