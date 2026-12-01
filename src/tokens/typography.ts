import type { TextStyle } from 'react-native';

/** Add the SUIT family to the consuming app's Expo font setup before using these tokens. */
export const typography = {
  captionXS: { fontFamily: 'SUIT', fontSize: 12, lineHeight: 19.2, fontWeight: '400', letterSpacing: -0.2 },
  bodyS: { fontFamily: 'SUIT', fontSize: 14, lineHeight: 22.4, fontWeight: '300', letterSpacing: -0.2 },
  bodyM: { fontFamily: 'SUIT', fontSize: 14, lineHeight: 22.4, fontWeight: '400', letterSpacing: -0.14 },
  cardTitle: { fontFamily: 'Pretendard', fontSize: 20, lineHeight: 24, fontWeight: '600', letterSpacing: -0.2 },
  cardBody: { fontFamily: 'Pretendard', fontSize: 16, lineHeight: 24, fontWeight: '400', letterSpacing: -0.16 },
  cardLabel: { fontFamily: 'Pretendard', fontSize: 12, lineHeight: 24, fontWeight: '500', letterSpacing: -0.12 },
  button: { fontFamily: 'Pretendard', fontSize: 14, lineHeight: 24, fontWeight: '500', letterSpacing: -0.14 }
} satisfies Record<string, TextStyle>;

export type TypographyToken = keyof typeof typography;
