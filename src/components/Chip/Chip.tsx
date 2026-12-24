import { GlassLayer } from '../GlassLayer';
import { Pressable, StyleSheet, Text, View, type PressableProps } from 'react-native';
import { colors, radius, spacing, typography } from '../../tokens';

export type ChipProps = Omit<PressableProps, 'children'> & {
  label: string;
  selected?: boolean;
};

export function Chip({ label, selected = false, style, ...props }: ChipProps) {
  return (
    <Pressable accessibilityRole="button" accessibilityState={{ selected }}
      style={state => [styles.root, selected && styles.selected,
        typeof style === 'function' ? style(state) : style]} {...props}>
      {({ pressed }) => <>
        {!selected && <GlassLayer color={colors.glassStrong} radius={radius.pill} />}
        {pressed && <View pointerEvents="none" style={styles.overlay} />}
        <Text numberOfLines={1} style={[styles.label, selected && styles.selectedLabel]}>{label}</Text>
      </>}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: {
    alignSelf: 'flex-start', minHeight: 38, justifyContent: 'center',
    paddingHorizontal: spacing.xxl, paddingVertical: spacing.md,
    borderRadius: radius.pill, overflow: 'hidden'
  },
  selected: { backgroundColor: colors.main },
  label: { ...typography.button, fontWeight: '400', color: colors.neutral600 },
  selectedLabel: { color: colors.white },
  overlay: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, backgroundColor: 'rgba(4, 5, 6, 0.1)' }
});
