import { Pressable, StyleSheet, Text, type PressableProps } from 'react-native';
import { colors, radius, spacing, typography } from '../../tokens';

export type ChipProps = Omit<PressableProps, 'children'> & {
  label: string;
};

export function Chip({ label, style, ...props }: ChipProps) {
  return (
    <Pressable
      accessibilityRole="button"
      style={({ pressed }) => [styles.root, pressed && styles.pressed, style]}
      {...props}
    >
      <Text numberOfLines={1} style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: {
    alignSelf: 'flex-start',
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
    backgroundColor: colors.glassStrong,
    shadowColor: colors.white,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 6,
    elevation: 2
  },
  label: { ...typography.bodyM, color: colors.neutral600 },
  pressed: { opacity: 0.78 }
});
