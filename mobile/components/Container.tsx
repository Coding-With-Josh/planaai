import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native';
import { useThemeTokens } from '@/lib/theme/ThemeProvider';

export const Container = ({ children }: { children: React.ReactNode }) => {
  const tokens = useThemeTokens();
  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: tokens.background }]}
    >
      {children}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    margin: 24,
    paddingHorizontal: 24,
  },
});
