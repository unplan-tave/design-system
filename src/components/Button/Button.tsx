import { GlassLayer } from '../GlassLayer';
import { Pressable, StyleSheet, Text, View, type PressableProps } from 'react-native';
import { colors, radius, spacing, typography } from '../../tokens';

export type ButtonProps = Omit<PressableProps, 'children'> & {
  label: string;
  variant?: 'primary' | 'secondary' | 'tertiary';
  disabled?: boolean;
};

export function Button({ label, variant = 'primary', disabled = false, style, ...props }: ButtonProps) {
  const primary = variant === 'primary';
  return (
    <Pressable accessibilityRole="button" accessibilityState={{ disabled }} disabled={disabled}
      style={state => [styles.base, primary ? styles.primary : styles.secondary,
        variant === 'tertiary' && styles.tertiary, primary && disabled && styles.disabled,
        typeof style === 'function' ? style(state) : style]} {...props}>
      {({ pressed }) => <>
        {variant === 'secondary' && <GlassLayer color={colors.glassStrong} radius={radius.pill} />}
        {pressed && !disabled && <View pointerEvents="none" style={styles.overlay} />}
        <Text style={[styles.label, primary ? styles.primaryLabel : styles.secondaryLabel]}>{label}</Text>
      </>}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: { minHeight: 41, paddingHorizontal: spacing.xxl, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  primary: { backgroundColor: colors.main, borderRadius: 21 },
  secondary: { borderRadius: 30 },
  tertiary: { backgroundColor: colors.transparent, borderRadius: radius.pill },
  disabled: { backgroundColor: colors.neutral400 },
  overlay: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, backgroundColor: 'rgba(4, 5, 6, 0.15)' },
  label: { ...typography.button },
  primaryLabel: { color: colors.white },
  secondaryLabel: { color: colors.neutral600, fontWeight: '400' }
});
