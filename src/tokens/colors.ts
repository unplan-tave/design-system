/** Replace these starter values with approved Unplan Figma color tokens. */
export const colors = {
  transparent: 'transparent', white: '#FFFFFF', black: '#000000', neutral50: '#F8F8F8', neutral100: '#F0F0F0',
  neutral300: '#D1D1D1', neutral500: '#858585', neutral700: '#4A4A4A', neutral900: '#191919', accent: '#5B5CE2', danger: '#D92D20'
} as const;
export type ColorToken = keyof typeof colors;
