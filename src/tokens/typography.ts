import type { TextStyle } from 'react-native';
/** Starter type scale. Add the product font family after confirming font assets/licensing. */
export const typography = {
  caption: { fontSize: 12, lineHeight: 16, fontWeight: '400' }, body: { fontSize: 16, lineHeight: 24, fontWeight: '400' },
  label: { fontSize: 14, lineHeight: 20, fontWeight: '600' }, heading: { fontSize: 20, lineHeight: 28, fontWeight: '700' }
} satisfies Record<string, TextStyle>;
export type TypographyToken = keyof typeof typography;
