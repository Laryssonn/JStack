import { useFonts } from 'expo-font';
import { StatusBar } from 'expo-status-bar';
import { Platform, PlatformColor } from 'react-native';
import { Main } from './src/Main';

export default function App() {
  const [isFontsLoaded] = useFonts({
    'GeneralSans-400': require('./src/assets/fonts/GeneralSans-Regular.otf'),
    'GeneralSans-600': require('./src/assets/fonts/GeneralSans-Semibold.otf'),
    'GeneralSans-700': require('./src/assets/fonts/GeneralSans-Bold.otf'),
  });

  if (!isFontsLoaded) {
    return null;
  }
  const isDarkMode = PlatformColor('dark');
  const isAndroid = Platform.OS === 'android';

  return (
    <>
      <StatusBar style={isDarkMode && !isAndroid ? 'light' : 'dark'} />
      <Main />
    </>
  );
}
