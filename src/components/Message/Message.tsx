import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing, typography } from '../../tokens';

export type MessageProps = {
  variant?: 'left' | 'right';
  text: string;
};

export function Message({ variant = 'left', text }: MessageProps) {
  const isLeft = variant === 'left';
  return (
    <View style={[styles.root, isLeft ? styles.left : styles.right]}>
      <Text style={styles.text}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    alignSelf: 'flex-start',
    maxWidth: '100%',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    backgroundColor: colors.messageLeft,
    borderTopLeftRadius: radius.message,
    borderTopRightRadius: radius.message,
    borderBottomLeftRadius: 2,
    borderBottomRightRadius: radius.message,
    shadowColor: colors.white,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 6,
    elevation: 2
  },
  left: { alignSelf: 'flex-start', backgroundColor: colors.messageLeft, borderBottomLeftRadius: 2, borderBottomRightRadius: radius.message },
  right: { alignSelf: 'flex-end', backgroundColor: colors.messageRight, borderBottomLeftRadius: radius.message, borderBottomRightRadius: 4 },
  text: { ...typography.bodyS, color: colors.neutral800 }
});
