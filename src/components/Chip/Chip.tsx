import { Pressable, StyleSheet, Text, type PressableProps } from 'react-native';
import { colors, radius, spacing, typography } from '../../tokens';
export type ChipProps = Omit<PressableProps, 'children'> & { label: string; selected?: boolean };
export function Chip({ label, selected = false, style, ...pressableProps }: ChipProps) {
  return <Pressable accessibilityRole="button" accessibilityState={{ selected }}
    style={({ pressed }) => [styles.base, selected && styles.selected, pressed && styles.pressed, typeof style === 'function' ? style({ pressed }) : style]} {...pressableProps}>
    <Text style={[styles.label, selected && styles.selectedLabel]}>{label}</Text>
  </Pressable>;
}
const styles = StyleSheet.create({
  base: { minHeight: 36, paddingHorizontal: spacing.md, paddingVertical: spacing.xs, borderRadius: radius.pill, borderWidth: StyleSheet.hairlineWidth, borderColor: colors.neutral300, backgroundColor: colors.white, alignItems: 'center', justifyContent: 'center' },
  selected: { borderColor: colors.accent, backgroundColor: colors.accent }, label: { ...typography.caption, color: colors.neutral700 }, selectedLabel: { color: colors.white }, pressed: { opacity: 0.75 }
});
