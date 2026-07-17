import { Tabs } from 'expo-router';

import { CrisisButton } from '@/components/CrisisButton';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';

export default function TeenLayout() {
  const scheme = useColorScheme() ?? 'light';

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[scheme].primary,
        headerRight: () => <CrisisButton />,
        headerRightContainerStyle: { paddingRight: 16 },
      }}
    >
      <Tabs.Screen name="home" options={{ title: 'Home', tabBarLabel: 'Home' }} />
      <Tabs.Screen name="explore" options={{ title: 'Explore', tabBarLabel: 'Explore' }} />
      <Tabs.Screen name="paths/index" options={{ title: 'Paths', tabBarLabel: 'Paths' }} />
      <Tabs.Screen name="ask" options={{ title: 'Ask', tabBarLabel: 'Ask' }} />
      <Tabs.Screen name="me" options={{ title: 'Me', tabBarLabel: 'Me' }} />
    </Tabs>
  );
}
