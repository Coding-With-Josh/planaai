import '../global.css';

import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { ThemeProvider } from '@/lib/theme/ThemeProvider';

export default function Layout() {
  const [loaded] = useFonts({
    regular: require('../assets/fonts/Instrument_Sans/InstrumentSans-Regular.ttf'),
    medium: require('../assets/fonts/Instrument_Sans/InstrumentSans-Medium.ttf'),
    semibold: require('../assets/fonts/Instrument_Sans/InstrumentSans-SemiBold.ttf'),
    bold: require('../assets/fonts/Instrument_Sans/InstrumentSans-Bold.ttf'),
    italic: require('../assets/fonts/Instrument_Sans/InstrumentSans-Italic.ttf'),
    regular_italic: require('../assets/fonts/Instrument_Sans/InstrumentSans-Italic.ttf'),
    medium_italic: require('../assets/fonts/Instrument_Sans/InstrumentSans-MediumItalic.ttf'),
    semibold_italic: require('../assets/fonts/Instrument_Sans/InstrumentSans-SemiBoldItalic.ttf'),
    bold_italic: require('../assets/fonts/Instrument_Sans/InstrumentSans-BoldItalic.ttf'),
    instrument_serif: require('../assets/fonts/Instrument_Serif/InstrumentSerif-Regular.ttf'),
    instrument_serif_italic: require('../assets/fonts/Instrument_Serif/InstrumentSerif-Italic.ttf'),
  });

  if (!loaded) {
    return null;
  }

  return (
    <ThemeProvider>
      <Stack>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="onboarding" options={{ headerShown: false }} />
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
        <Stack.Screen name="(personalization)" options={{ headerShown: false }} />
        <Stack.Screen name="(main)" options={{ headerShown: false }} />
      </Stack>
    </ThemeProvider>
  );
}
