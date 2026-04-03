import { Link, Stack } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { Container } from '@/components/Container';
import { useThemeTokens } from '@/lib/theme/ThemeProvider';

export default function NotFoundScreen() {
  const tokens = useThemeTokens();

  return (
    <View style={[styles.container, { backgroundColor: tokens.background }]}>
      <Stack.Screen options={{ title: 'Oops!' }} />
      <Container>
        <Text style={[styles.title, { color: tokens.foreground }]}>
          {"This screen doesn't exist."}
        </Text>
        <Link href="/" style={styles.link}>
          <Text style={[styles.linkText, { color: tokens.accent }]}>
            Go to home screen!
          </Text>
        </Link>
      </Container>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  link: {
    marginTop: 16,
    paddingTop: 16,
  },
  linkText: {
    fontSize: 16,
  },
});
