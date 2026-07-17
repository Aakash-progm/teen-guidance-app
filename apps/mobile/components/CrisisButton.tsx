import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text } from 'react-native';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';

export function CrisisButton() {
  const scheme = useColorScheme() ?? 'light';
  return (
    <Link href="/crisis" asChild>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Open crisis resources"
        style={({ pressed }) => [
          styles.button,
          {
            backgroundColor: Colors[scheme].crisis,
            opacity: pressed ? 0.85 : 1,
          },
        ]}
      >
        <Text style={styles.text}>Crisis help</Text>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  text: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
});
