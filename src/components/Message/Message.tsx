import { GlassLayer } from '../GlassLayer';
import type { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing, typography } from '../../tokens';

export type MessageProps = {
  variant?: 'left' | 'right' | 'cardAdded' | 'cardHorizontal' | 'pagination';
  text?: string;
  children?: ReactNode;
  pageCount?: number;
  currentPage?: number;
};

export function Message({ variant = 'left', text, children, pageCount = 5, currentPage = 0 }: MessageProps) {
  if (variant === 'pagination') {
    return <View accessibilityLabel={`${currentPage + 1} / ${pageCount}`} style={styles.pagination}>
      {Array.from({ length: Math.max(0, pageCount) }, (_, index) =>
        <View key={index} style={[styles.dot, index === currentPage && styles.activeDot]} />)}
    </View>;
  }
  if (variant === 'cardAdded' || variant === 'cardHorizontal') {
    return <View style={[styles.card, variant === 'cardAdded' ? styles.cardAdded : styles.cardHorizontal]}>
      {children ?? <Text style={styles.text}>{text}</Text>}
    </View>;
  }
  return <View style={[styles.root, variant === 'left' ? styles.left : styles.right]}>
    <GlassLayer color={variant === 'left' ? colors.messageLeft : colors.messageRight} radius={radius.message} />
    <Text style={styles.text}>{text}</Text>
  </View>;
}

const styles = StyleSheet.create({
  root: { alignSelf: 'flex-start', maxWidth: '100%', paddingHorizontal: spacing.xxl, paddingVertical: spacing.md,
    borderTopLeftRadius: radius.message, borderTopRightRadius: radius.message },
  left: { alignSelf: 'flex-start', overflow: 'hidden', borderBottomLeftRadius: 4, borderBottomRightRadius: radius.message },
  right: { alignSelf: 'flex-end', overflow: 'hidden', borderBottomLeftRadius: radius.message, borderBottomRightRadius: 4 },
  text: { ...typography.bodyS, color: colors.neutral800 },
  card: { backgroundColor: colors.glass, borderRadius: radius.card, gap: spacing.xl },
  cardAdded: { width: 337, maxWidth: '100%', padding: spacing.xxxxl },
  cardHorizontal: { width: 200, paddingHorizontal: 14, paddingTop: 11, paddingBottom: 13, borderRadius: 18, backgroundColor: colors.messageLeft },
  pagination: { flexDirection: 'row', gap: 4, alignItems: 'center', justifyContent: 'center' },
  dot: { width: 4, height: 4, borderRadius: 2, backgroundColor: colors.neutral400 },
  activeDot: { backgroundColor: colors.white }
});
