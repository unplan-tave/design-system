/** Figma-confirmed spacing values used in the AI tab component section. */
export const spacing = {
  none: 0,
  xxs: 2,
  xs: 4,
  sm: 6,
  md: 8,
  lg: 10,
  xl: 12,
  xxl: 16,
  xxxl: 18,
  xxxxl: 20
} as const;

export type SpacingToken = keyof typeof spacing;
