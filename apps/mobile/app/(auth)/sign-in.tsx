import { Link, router } from 'expo-router';
import { useState } from 'react';
import { Alert, TextInput } from 'react-native';

import { Button, Screen, Subtitle, Title } from '@/components/ui';
import { useAuth } from '@/contexts/AuthContext';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';

export default function SignInScreen() {
  const { signIn } = useAuth();
  const scheme = useColorScheme() ?? 'light';
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignIn = async () => {
    try {
      setLoading(true);
      await signIn(email.trim(), password);
      router.replace('/');
    } catch (error) {
      Alert.alert('Sign in failed', String(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen>
      <Title>Welcome back</Title>
      <Subtitle>Sign in to continue your journey.</Subtitle>

      <TextInput
        accessibilityLabel="Email"
        autoCapitalize="none"
        keyboardType="email-address"
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={[inputStyle, { color: Colors[scheme].text, borderColor: Colors[scheme].border }]}
        placeholderTextColor={Colors[scheme].textSecondary}
      />
      <TextInput
        accessibilityLabel="Password"
        secureTextEntry
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        style={[inputStyle, { color: Colors[scheme].text, borderColor: Colors[scheme].border }]}
        placeholderTextColor={Colors[scheme].textSecondary}
      />

      <Button label={loading ? 'Signing in...' : 'Sign in'} onPress={handleSignIn} disabled={loading} />

      <Link href="/(auth)/sign-up" style={{ marginTop: 16 }}>
        <Subtitle>New here? Create an account</Subtitle>
      </Link>
    </Screen>
  );
}

const inputStyle = {
  borderWidth: 1,
  borderRadius: 12,
  padding: 14,
  marginTop: 12,
  fontSize: 16,
};
