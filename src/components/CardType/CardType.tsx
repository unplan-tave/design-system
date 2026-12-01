import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing, typography } from '../../tokens';

export type CardTypeProps = {
  variant?: 'pin' | 'repeat' | 'queue';
};

const labels = { pin: '일정', repeat: '반복', queue: '할 일' } as const;

export function CardType({ variant = 'pin' }: CardTypeProps) {
  return (
    <View style={[styles.root, variant === 'pin' ? styles.pin : variant === 'repeat' ? styles.repeat : styles.queue]}>
      <Text style={[styles.label, variant === 'queue' && styles.queueLabel]}>{labels[variant]}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { width: 36, minHeight: 24, paddingHorizontal: 6, borderRadius: radius.small, alignItems: 'center', justifyContent: 'center' },
  pin: { backgroundColor: colors.main },
  repeat: { backgroundColor: colors.neutral300 },
  queue: { backgroundColor: colors.white },
  label: { ...typography.cardLabel, color: colors.white },
  queueLabel: { color: colors.mainDark }
});
