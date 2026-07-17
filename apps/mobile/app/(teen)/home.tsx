import { Link } from 'expo-router';
import { ScrollView, StyleSheet } from 'react-native';

import { Badge, Body, Button, Card, Screen, Subtitle, Title } from '@/components/ui';
import { useAuth } from '@/contexts/AuthContext';
import { getArticles, getLearningPaths } from '@/lib/content';

export default function TeenHomeScreen() {
  const { profile, teenProfile } = useAuth();
  const ageBand = teenProfile?.ageBand ?? '13-15';
  const articles = getArticles({ ageBand, audience: 'teen' });
  const paths = getLearningPaths(ageBand);
  const featured = articles[0];
  const featuredPath = paths[0];

  return (
    <Screen style={{ padding: 0 }}>
      <ScrollView contentContainerStyle={styles.content}>
        <Title>Hi, {profile?.displayName ?? 'there'}</Title>
        <Subtitle>Continue learning at your pace. Your private space stays private.</Subtitle>

        {featuredPath ? (
          <Card>
            <Badge label="Continue path" />
            <Title>{featuredPath.title}</Title>
            <Subtitle>{featuredPath.description}</Subtitle>
            <Link href={`/(teen)/paths/${featuredPath.id}`} asChild>
              <Button label="Continue" onPress={() => {}} />
            </Link>
          </Card>
        ) : null}

        {featured ? (
          <Card>
            <Badge label="Suggested read" />
            <Title>{featured.title}</Title>
            <Subtitle>{featured.summary}</Subtitle>
            <Link href={`/article/${featured.slug}`} asChild>
              <Button label="Read article" variant="secondary" onPress={() => {}} />
            </Link>
          </Card>
        ) : null}

        <Card>
          <Title>Have a question?</Title>
          <Body>Ask in a safe, age-appropriate chat grounded in our guides.</Body>
          <Link href="/(teen)/ask" asChild>
            <Button label="Ask something" onPress={() => {}} />
          </Link>
        </Card>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, paddingBottom: 40 },
});
