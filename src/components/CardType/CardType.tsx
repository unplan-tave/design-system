import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, typography } from '../../tokens';

export type CardTypeProps = {
  variant?: 'pin' | 'repeat' | 'queue' | 'selected' | 'unselected';
  label?: string;
  icon?: ReactNode;
};

const labels = { pin: '일정', repeat: '반복', queue: '할 일', selected: '전체 선택', unselected: '전체 선택' } as const;

export function CardType({ variant = 'pin', label, icon }: CardTypeProps) {
  const selection = variant === 'selected' || variant === 'unselected';
  return (
    <View style={[styles.root, styles[variant], selection && styles.selection]}>
      {selection && icon}
      <Text style={[styles.label, variant === 'queue' && styles.queueLabel,
        (variant === 'repeat' || variant === 'unselected') && styles.mutedLabel,
        variant === 'selected' && styles.selectedLabel]}>{label ?? labels[variant]}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { minHeight: 24, paddingHorizontal: 6, borderRadius: radius.small, alignItems: 'center', justifyContent: 'center', flexDirection: 'row' },
  pin: { backgroundColor: colors.main },
  repeat: { backgroundColor: colors.neutral300 },
  queue: { backgroundColor: colors.white },
  selected: { backgroundColor: 'rgba(255, 255, 255, 0.5)' },
  unselected: { backgroundColor: 'rgba(255, 255, 255, 0.5)' },
  selection: { paddingLeft: 4, gap: 2 },
  label: { ...typography.cardLabel, color: colors.white },
  queueLabel: { color: colors.mainDark },
  mutedLabel: { color: colors.neutral600 },
  selectedLabel: { color: colors.mainDark }
});
