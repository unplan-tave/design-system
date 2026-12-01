/** 4pt base spacing scale; align with approved Figma variables before release. */
export const spacing = { none: 0, xxs: 2, xs: 4, sm: 8, md: 12, lg: 16, xl: 20, xxl: 24, xxxl: 32 } as const;
export type SpacingToken = keyof typeof spacing;
