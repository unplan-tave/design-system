import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import { Suit_300Light, Suit_400Regular, Suit_500Medium } from '@expo-google-fonts/suit';
import { Pretendard_400Regular, Pretendard_500Medium, Pretendard_600SemiBold } from '@expo-google-fonts/pretendard';

export default function RootLayout() {
  const [loaded] = useFonts({ SuitLight: Suit_300Light, SuitRegular: Suit_400Regular, SuitMedium: Suit_500Medium, Pretendard: Pretendard_400Regular, PretendardMedium: Pretendard_500Medium, PretendardSemiBold: Pretendard_600SemiBold });
  if (!loaded) return null;
  return <><StatusBar style="light" /><Stack screenOptions={{ headerShown: false }} /></>;
}
