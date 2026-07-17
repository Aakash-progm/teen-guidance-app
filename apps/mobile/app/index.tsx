import { Redirect } from 'expo-router';
import { ActivityIndicator } from 'react-native';

import { Screen } from '@/components/ui';
import { useAuth } from '@/contexts/AuthContext';

export default function Index() {
  const { loading, session, profile, teenProfile } = useAuth();

  if (loading) {
    return (
      <Screen style={{ justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </Screen>
    );
  }

  if (!session) return <Redirect href="/(auth)/welcome" />;

  if (!profile?.onboardingComplete) {
    return <Redirect href="/(auth)/role-select" />;
  }

  if (profile.role === 'teen') {
    if (teenProfile?.requiresParentLink) {
      return <Redirect href="/(auth)/link-parent" />;
    }
    return <Redirect href="/(teen)/home" />;
  }

  return <Redirect href="/(parent)/home" />;
}
