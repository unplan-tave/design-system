export const radius = {
  small: 8,
  medium: 12,
  message: 19,
  card: 30,
  pill: 999
} as const;

export type RadiusToken = keyof typeof radius;
