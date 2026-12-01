import { Pressable, StyleSheet, Text, type PressableProps } from 'react-native';
import { colors, radius, spacing, typography } from '../../tokens';

export type ButtonProps = Omit<PressableProps, 'children'> & {
  label: string;
  variant?: 'primary' | 'secondary' | 'tertiary';
  disabled?: boolean;
};

export function Button({ label, variant = 'primary', disabled = false, style, ...pressableProps }: ButtonProps) {
  return (
    <Pressable accessibilityRole="button" accessibilityState={{ disabled }} disabled={disabled}
      style={({ pressed }) => [styles.base, styles[variant], disabled && styles.disabled, pressed && !disabled && styles.pressed, typeof style === 'function' ? style({ pressed }) : style]} {...pressableProps}>
      <Text style={[styles.label, variant === 'primary' && styles.primaryLabel]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: { minHeight: 48, paddingHorizontal: spacing.lg, paddingVertical: spacing.md, borderRadius: radius.medium, alignItems: 'center', justifyContent: 'center' },
  primary: { backgroundColor: colors.main }, secondary: { backgroundColor: colors.glassStrong }, tertiary: { backgroundColor: colors.transparent },
  label: { ...typography.button, color: colors.neutral900 }, primaryLabel: { color: colors.white }, disabled: { opacity: 0.45 }, pressed: { opacity: 0.78 }
});
