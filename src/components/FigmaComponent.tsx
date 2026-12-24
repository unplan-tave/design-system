import { Pressable, StyleSheet, Text, View, type TextStyle } from 'react-native';
import { SvgXml } from 'react-native-svg';
import { figmaScenes } from '../assets/scenes';

export type FigmaSceneName = keyof typeof figmaScenes;
export type ScheduleCardVariant = Extract<FigmaSceneName, `Card/${string}`>;

export type FigmaComponentProps = {
  name: FigmaSceneName;
  /** Override text using the layer IDs listed in figmaScenes[name].texts. */
  textOverrides?: Record<string, string>;
  textStyles?: Record<string, TextStyle>;
  onPress?: () => void;
  accessibilityLabel?: string;
};

/** Fixed-size Figma variants with native, editable text over their vector artwork. */
export function FigmaComponent({ name, textOverrides, textStyles, onPress, accessibilityLabel }: FigmaComponentProps) {
  const scene = figmaScenes[name];
  const content = <>
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <SvgXml xml={scene.svg} width={scene.width} height={scene.height} />
    </View>
    {scene.texts.map(t => <Text key={t.id} style={[
      {
        position: 'absolute', left: t.x, top: t.y, width: t.width + 1,
        fontFamily: t.font, fontWeight: t.weight as TextStyle['fontWeight'],
        fontSize: t.size, lineHeight: t.lineHeight, letterSpacing: t.letterSpacing,
        color: t.color, includeFontPadding: false,
        textAlign: t.align.toLowerCase() as TextStyle['textAlign']
      },
      textStyles?.[t.id]
    ]}>{textOverrides?.[t.id] ?? t.text}</Text>)}
  </>;
  const style = { width: scene.width, height: scene.height };
  return onPress
    ? <Pressable accessibilityRole="button" accessibilityLabel={accessibilityLabel} onPress={onPress} style={style}>{content}</Pressable>
    : <View accessibilityLabel={accessibilityLabel} style={style}>{content}</View>;
}

export function ScheduleCard({ variant, ...props }: Omit<FigmaComponentProps, 'name'> & { variant: ScheduleCardVariant }) {
  return <FigmaComponent name={variant} {...props} />;
}

export { figmaScenes } from '../assets/scenes';
