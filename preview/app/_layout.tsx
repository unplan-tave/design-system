import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import { Suit_300Light, Suit_400Regular, Suit_500Medium } from '@expo-google-fonts/suit';

export default function RootLayout() {
  const [loaded] = useFonts({ SUITLight: Suit_300Light, SUIT: Suit_400Regular, SUITMedium: Suit_500Medium });
  if (!loaded) return null;
  return <><StatusBar style="light" /><Stack screenOptions={{ headerShown: false }} /></>;
}
