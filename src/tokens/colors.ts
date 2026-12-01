/** Values transcribed from the AI component section in Figma. */
export const colors = {
  transparent: 'transparent',
  white: '#FFFFFF',
  black: '#000000',
  main: '#248DFE',
  mainDark: '#007BFF',
  neutral300: '#B9C1C9',
  neutral400: '#99A1A9',
  neutral500: '#777F88',
  neutral600: '#565E66',
  neutral700: '#363E46',
  neutral800: '#1A2026',
  neutral900: '#040506',
  black50: '#04050680',
  messageLeft: 'rgba(255, 255, 255, 0.3)',
  messageRight: 'rgba(255, 255, 255, 0.8)',
  glass: 'rgba(255, 255, 255, 0.4)',
  glassStrong: 'rgba(255, 255, 255, 0.7)',
  glassSoft: 'rgba(255, 255, 255, 0.3)'
} as const;

export type ColorToken = keyof typeof colors;
