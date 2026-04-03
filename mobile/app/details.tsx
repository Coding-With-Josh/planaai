import { View } from 'react-native';
import { Stack, useLocalSearchParams } from 'expo-router';
import { Container } from '@/components/Container';
import { ScreenContent } from '@/components/ScreenContent';
import { useThemeTokens } from '@/lib/theme/ThemeProvider';

export default function Details() {
  const { name } = useLocalSearchParams<{ name: string }>();
  const tokens = useThemeTokens();

  return (
    <View style={[styles.container, { backgroundColor: tokens.background }]}>
      <Stack.Screen options={{ title: 'Details' }} />
      <Container>
        <ScreenContent
          path="screens/details.tsx"
          title={`Showing details for user ${name}`}
        />
      </Container>
    </View>
  );
}

const styles = {
  container: { flex: 1 } as const,
};
