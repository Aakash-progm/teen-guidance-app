import { Link, router } from 'expo-router';
import { useState } from 'react';
import { Alert, TextInput } from 'react-native';

import { Button, Screen, Subtitle, Title } from '@/components/ui';
import { useAuth } from '@/contexts/AuthContext';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';

export default function SignUpScreen() {
  const { signUp } = useAuth();
  const scheme = useColorScheme() ?? 'light';
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignUp = async () => {
    try {
      setLoading(true);
      await signUp(email.trim(), password);
      router.replace('/(auth)/role-select');
    } catch (error) {
      Alert.alert('Sign up failed', String(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Screen>
      <Title>Create your account</Title>
      <Subtitle>Teens and parents each get an experience designed for them.</Subtitle>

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
        placeholder="Password (min 6 characters)"
        value={password}
        onChangeText={setPassword}
        style={[inputStyle, { color: Colors[scheme].text, borderColor: Colors[scheme].border }]}
        placeholderTextColor={Colors[scheme].textSecondary}
      />

      <Button label={loading ? 'Creating account...' : 'Continue'} onPress={handleSignUp} disabled={loading} />

      <Link href="/(auth)/sign-in" style={{ marginTop: 16 }}>
        <Subtitle>Already have an account? Sign in</Subtitle>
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
