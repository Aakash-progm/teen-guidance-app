import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, TextInput } from 'react-native';
import type { AgeBand } from '@adolescence-guide/shared';
import { AGE_BANDS } from '@adolescence-guide/shared';

import { Button, Screen, Subtitle, Title } from '@/components/ui';
import { useAuth } from '@/contexts/AuthContext';
import * as api from '@/lib/api';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';

export default function TeenOnboardingScreen() {
  const { session, refresh } = useAuth();
  const scheme = useColorScheme() ?? 'light';
  const [displayName, setDisplayName] = useState('');
  const [ageBand, setAgeBand] = useState<AgeBand>('13-15');
  const [loading, setLoading] = useState(false);

  const handleContinue = async () => {
    if (!session) return;
    if (!displayName.trim()) {
      Alert.alert('Name required', 'Please enter a display name.');
      return;
    }
    try {
      setLoading(true);
      await api.saveTeenOnboarding({
        userId: session.userId,
        email: session.email,
        displayName: displayName.trim(),
        ageBand,
      });
      await refresh();
      router.replace('/');
    } catch (error) {
      Alert.alert('Setup failed', String(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen>
      <Title>Tell us about you</Title>
      <Subtitle>Your age band helps us show appropriate content. We do not share private activity with parents.</Subtitle>

      <TextInput
        accessibilityLabel="Display name"
        placeholder="Display name"
        value={displayName}
        onChangeText={setDisplayName}
        style={[styles.input, { color: Colors[scheme].text, borderColor: Colors[scheme].border }]}
        placeholderTextColor={Colors[scheme].textSecondary}
      />

      <Subtitle>Select your age band</Subtitle>
      {AGE_BANDS.map((band) => (
        <Pressable
          key={band.value}
          accessibilityRole="button"
          accessibilityState={{ selected: ageBand === band.value }}
          onPress={() => setAgeBand(band.value)}
          style={[
            styles.option,
            {
              borderColor: ageBand === band.value ? Colors[scheme].primary : Colors[scheme].border,
              backgroundColor:
                ageBand === band.value ? Colors[scheme].primarySoft : Colors[scheme].card,
            },
          ]}
        >
          <Text style={{ color: Colors[scheme].text, fontWeight: '600' }}>{band.label}</Text>
        </Pressable>
      ))}

      {ageBand === '10-12' ? (
        <Subtitle>A parent link will be required for accounts ages 10–12.</Subtitle>
      ) : null}

      <Button label={loading ? 'Saving...' : 'Continue'} onPress={handleContinue} disabled={loading} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
    marginVertical: 12,
    fontSize: 16,
  },
  option: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
    marginTop: 8,
  },
});
