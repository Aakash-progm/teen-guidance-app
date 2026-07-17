import { Link } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { Body, Button, Screen, Subtitle, Title } from '@/components/ui';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';

export default function WelcomeScreen() {
  const scheme = useColorScheme() ?? 'light';

  return (
    <Screen style={styles.container}>
      <View style={[styles.hero, { backgroundColor: Colors[scheme].primarySoft }]}>
        <Text style={[styles.logo, { color: Colors[scheme].primary }]}>Guidance</Text>
        <Title>Navigate adolescence together</Title>
        <Subtitle>
          Reliable, age-appropriate guidance for teens—and supportive resources for parents.
        </Subtitle>
      </View>

      <Body>
        Built for trust: expert-reviewed content, private teen spaces, and parent visibility only when
        teens choose to share.
      </Body>

      <Link href="/(auth)/sign-up" asChild>
        <Button label="Get started" onPress={() => {}} />
      </Link>
      <Link href="/(auth)/sign-in" asChild>
        <Button label="Sign in" variant="secondary" onPress={() => {}} />
      </Link>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: { justifyContent: 'center' },
  hero: {
    borderRadius: 20,
    padding: 24,
    marginBottom: 24,
  },
  logo: {
    fontSize: 14,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: 8,
  },
});
