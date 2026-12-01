export const radius = { none: 0, sm: 6, md: 12, lg: 16, pill: 999 } as const;
export type RadiusToken = keyof typeof radius;
