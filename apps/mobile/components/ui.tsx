import { Pressable, StyleSheet, Text, View, type ViewProps } from 'react-native';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';

export function Screen({ children, style, ...props }: ViewProps) {
  const scheme = useColorScheme() ?? 'light';
  return (
    <View style={[styles.screen, { backgroundColor: Colors[scheme].background }, style]} {...props}>
      {children}
    </View>
  );
}

export function Card({ children, style, ...props }: ViewProps) {
  const scheme = useColorScheme() ?? 'light';
  return (
    <View
      style={[styles.card, { backgroundColor: Colors[scheme].card, borderColor: Colors[scheme].border }, style]}
      {...props}
    >
      {children}
    </View>
  );
}

export function Title({ children }: { children: React.ReactNode }) {
  const scheme = useColorScheme() ?? 'light';
  return <Text style={[styles.title, { color: Colors[scheme].text }]}>{children}</Text>;
}

export function Subtitle({ children }: { children: React.ReactNode }) {
  const scheme = useColorScheme() ?? 'light';
  return <Text style={[styles.subtitle, { color: Colors[scheme].textSecondary }]}>{children}</Text>;
}

export function Body({ children }: { children: React.ReactNode }) {
  const scheme = useColorScheme() ?? 'light';
  return <Text style={[styles.body, { color: Colors[scheme].text }]}>{children}</Text>;
}

export function Button({
  label,
  onPress,
  variant = 'primary',
  disabled,
}: {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'danger';
  disabled?: boolean;
}) {
  const scheme = useColorScheme() ?? 'light';
  const palette = Colors[scheme];
  const bg =
    variant === 'primary'
      ? palette.primary
      : variant === 'danger'
        ? palette.danger
        : palette.primarySoft;
  const color = variant === 'secondary' ? palette.primary : '#FFFFFF';

  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: bg, opacity: disabled ? 0.5 : pressed ? 0.85 : 1 },
      ]}
    >
      <Text style={[styles.buttonText, { color }]}>{label}</Text>
    </Pressable>
  );
}

export function Badge({ label }: { label: string }) {
  const scheme = useColorScheme() ?? 'light';
  return (
    <View style={[styles.badge, { backgroundColor: Colors[scheme].primarySoft }]}>
      <Text style={[styles.badgeText, { color: Colors[scheme].primary }]}>{label}</Text>
    </View>
  );
}

export function EmptyState({ title, description }: { title: string; description: string }) {
  return (
    <Card style={styles.empty}>
      <Title>{title}</Title>
      <Subtitle>{description}</Subtitle>
    </Card>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: 20 },
  card: {
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    marginBottom: 12,
  },
  title: { fontSize: 24, fontWeight: '700', marginBottom: 8 },
  subtitle: { fontSize: 15, lineHeight: 22 },
  body: { fontSize: 16, lineHeight: 24 },
  button: {
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 18,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: { fontSize: 16, fontWeight: '600' },
  badge: {
    alignSelf: 'flex-start',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginBottom: 8,
  },
  badgeText: { fontSize: 12, fontWeight: '600' },
  empty: { marginTop: 24 },
});
