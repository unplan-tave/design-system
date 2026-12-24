import { figmaVariables as v } from './figma';

/** Named aliases used by the React Native components. */
export const colors = {
  transparent: 'transparent',
  white: v['Grayscale/000'],
  black: '#000000',
  main: v['Main/Main'],
  mainDark: v['Main/Dark'],
  mainLight: v['Main/Light'],
  sub: v['Sub/Sub'],
  neutral100: v['Grayscale/100'],
  neutral200: v['Grayscale/200'],
  neutral300: v['Grayscale/300'],
  neutral400: v['Grayscale/400'],
  neutral500: v['Grayscale/500'],
  neutral600: v['Grayscale/600'],
  neutral700: v['Grayscale/700'],
  neutral800: v['Grayscale/800'],
  neutral900: v['Grayscale/900'],
  black50: v['Grayscale/Opacity/950'],
  messageLeft: 'rgba(255, 255, 255, 0.3)',
  messageRight: 'rgba(255, 255, 255, 0.8)',
  glass: 'rgba(255, 255, 255, 0.4)',
  glassStrong: 'rgba(255, 255, 255, 0.7)',
  glassSoft: 'rgba(255, 255, 255, 0.3)'
} as const;

export type ColorToken = keyof typeof colors;
