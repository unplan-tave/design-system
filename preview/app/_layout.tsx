import { useFonts } from 'expo-font';
import RootLayout from '../root-layout';

export default function NativeLayout() {
  const [loaded, error] = useFonts({
    Pretendard: require('pretendard/dist/public/variable/PretendardVariable.ttf'),
    Barlow: require('@expo-google-fonts/barlow/600SemiBold/Barlow_600SemiBold.ttf'),
  });
  if (error) throw error;
  if (!loaded) return null;
  return <RootLayout />;
}
