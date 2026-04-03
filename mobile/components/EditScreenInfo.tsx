import { StyleSheet, Text, View } from 'react-native';
import { useThemeTokens } from '@/lib/theme/ThemeProvider';

export const EditScreenInfo = ({ path }: { path: string }) => {
  const tokens = useThemeTokens();
  const title = 'Open up the code for this screen:';
  const description =
    'Change any of the text, save the file, and your app will automatically update.';

  return (
    <View>
      <View style={styles.getStartedContainer}>
        <Text style={[styles.getStartedText, { color: tokens.foreground }]}>
          {title}
        </Text>
        <View style={[styles.codeHighlightContainer, { backgroundColor: tokens.buttonSecondaryBg }]}>
          <Text style={{ color: tokens.foreground }}>{path}</Text>
        </View>
        <Text style={[styles.getStartedText, { color: tokens.foregroundMuted }]}>
          {description}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  codeHighlightContainer: {
    borderRadius: 4,
    paddingHorizontal: 4,
    marginVertical: 8,
  },
  getStartedContainer: {
    alignItems: 'center',
    marginHorizontal: 48,
  },
  getStartedText: {
    fontSize: 18,
    lineHeight: 24,
    textAlign: 'center',
  },
});
