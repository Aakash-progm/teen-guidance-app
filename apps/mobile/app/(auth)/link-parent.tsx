import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, TextInput } from 'react-native';

import { Button, Screen, Subtitle, Title } from '@/components/ui';
import { useAuth } from '@/contexts/AuthContext';
import * as api from '@/lib/api';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';

export default function LinkParentScreen() {
  const { session, refresh } = useAuth();
  const scheme = useColorScheme() ?? 'light';
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLink = async () => {
    if (!session) return;
    try {
      setLoading(true);
      await api.acceptInvite(session.userId, code.trim());
      await refresh();
      router.replace('/(teen)/home');
    } catch (error) {
      Alert.alert('Link failed', String(error));
    } finally {
      setLoading(false);
    }
  };

  const handleSkip = () => {
    router.replace('/(teen)/home');
  };

  return (
    <Screen>
      <Title>Link a parent</Title>
      <Subtitle>
        Because you are 10–12, a parent link is required. Ask your parent for their 6-character invite code.
      </Subtitle>

      <TextInput
        accessibilityLabel="Invite code"
        autoCapitalize="characters"
        maxLength={6}
        placeholder="Invite code"
        value={code}
        onChangeText={setCode}
        style={{
          borderWidth: 1,
          borderRadius: 12,
          padding: 14,
          marginVertical: 12,
          fontSize: 20,
          letterSpacing: 4,
          textAlign: 'center',
          color: Colors[scheme].text,
          borderColor: Colors[scheme].border,
        }}
        placeholderTextColor={Colors[scheme].textSecondary}
      />

      <Button label={loading ? 'Linking...' : 'Link parent'} onPress={handleLink} disabled={loading} />
      <Button label="Skip for now (demo)" variant="secondary" onPress={handleSkip} />
    </Screen>
  );
}
