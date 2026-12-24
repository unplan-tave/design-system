import { Platform, StyleSheet, View, type ViewStyle } from 'react-native';
import { BlurView } from 'expo-blur';

export function GlassLayer({ color, radius }: { color: string; radius: number }) {
  const webBlur = { backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)' } as ViewStyle;
  const inset = { boxShadow: 'inset 0px 0px 12px 0px rgba(255, 255, 255, 0.8)' } as ViewStyle;
  return <View pointerEvents="none" style={[StyleSheet.absoluteFill, { borderRadius: radius, overflow: 'hidden' }]}>
    {Platform.OS === 'web'
      ? <View style={[StyleSheet.absoluteFill, webBlur]} />
      : Platform.OS === 'ios' && <BlurView intensity={60} tint="default" style={StyleSheet.absoluteFill} />}
    <View style={[StyleSheet.absoluteFill, { backgroundColor: color, borderRadius: radius }, inset]} />
  </View>;
}
