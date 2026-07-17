import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, TextInput } from 'react-native';

import { Button, Screen, Subtitle, Title } from '@/components/ui';
import { useAuth } from '@/contexts/AuthContext';
import * as api from '@/lib/api';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';

export default function ParentOnboardingScreen() {
  const { session, refresh } = useAuth();
  const scheme = useColorScheme() ?? 'light';
  const [displayName, setDisplayName] = useState('');
  const [loading, setLoading] = useState(false);

  const handleContinue = async () => {
    if (!session) return;
    if (!displayName.trim()) {
      Alert.alert('Name required', 'Please enter your name.');
      return;
    }
    try {
      setLoading(true);
      await api.saveParentOnboarding({
        userId: session.userId,
        email: session.email,
        displayName: displayName.trim(),
      });
      await refresh();
      router.replace('/(parent)/home');
    } catch (error) {
      Alert.alert('Setup failed', String(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen>
      <Title>Welcome, parent</Title>
      <Subtitle>
        You will see conversation starters and any progress your teen chooses to share—not private chats or browsing.
      </Subtitle>

      <TextInput
        accessibilityLabel="Display name"
        placeholder="Your name"
        value={displayName}
        onChangeText={setDisplayName}
        style={{
          borderWidth: 1,
          borderRadius: 12,
          padding: 14,
          marginVertical: 12,
          fontSize: 16,
          color: Colors[scheme].text,
          borderColor: Colors[scheme].border,
        }}
        placeholderTextColor={Colors[scheme].textSecondary}
      />

      <Button label={loading ? 'Saving...' : 'Continue'} onPress={handleContinue} disabled={loading} />
    </Screen>
  );
}
