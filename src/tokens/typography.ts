import type { TextStyle } from 'react-native';
import { figmaTextStyles } from './figma';

const textStyle = (size: number, weight: TextStyle['fontWeight'], linePercent = 160) => ({
  fontFamily: 'Pretendard', fontSize: size, fontWeight: weight,
  lineHeight: size * linePercent / 100, letterSpacing: size * -0.02
} satisfies TextStyle);

/** React Native uses absolute line heights and letter spacing. */
export const typography = {
  captionXS: textStyle(figmaTextStyles['caption XS'].fontSize, '400'),
  bodyS: textStyle(figmaTextStyles['Body S'].fontSize, '300'),
  bodyM: textStyle(figmaTextStyles['Body M'].fontSize, '400'),
  titleS: textStyle(figmaTextStyles['Title S'].fontSize, '600'),
  titleM: textStyle(figmaTextStyles['Title M'].fontSize, '700'),
  titleL: textStyle(figmaTextStyles['Title L'].fontSize, '700', 140),
  display: textStyle(figmaTextStyles.Display.fontSize, '800'),
  cardTitle: textStyle(20, '600', 120),
  cardBody: textStyle(16, '400', 150),
  cardLabel: textStyle(12, '500'),
  button: textStyle(14, '500')
} satisfies Record<string, TextStyle>;

export type TypographyToken = keyof typeof typography;
