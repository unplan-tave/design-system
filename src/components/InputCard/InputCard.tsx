import { GlassLayer } from '../GlassLayer';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { CardType } from '../CardType';
import { Icon } from '../Icon';
import { colors, radius, spacing, typography } from '../../tokens';

export type InputCardProps = {
  title?: string;
  schedule?: string;
  location?: string;
  repeat?: string;
  memo?: string;
  onClose?: () => void;
  onEdit?: () => void;
  onSubmit?: () => void;
};

export function InputCard({ title = '제목', schedule = '매주 월· 수·금 09:00 ~ 10:00', location = '강남역', repeat = '계속 반복', memo = '발표자료 챙기기', onClose, onEdit, onSubmit }: InputCardProps) {
  return (
    <View style={styles.root}>
      <GlassLayer color={colors.glass} radius={radius.card} />
      <View style={styles.topRow}>
        <View style={styles.types}><CardType variant="pin" /><CardType variant="repeat" /></View>
        <Pressable accessibilityRole="button" accessibilityLabel="닫기" onPress={onClose}><Icon name="Close/24/Default" /></Pressable>
      </View>
      <View style={styles.content}>
        <Text style={styles.title}>{title}</Text>
        <View style={styles.detailRow}><Icon name="Calendar/16/Default" color={colors.neutral400} /><Text style={styles.detail}>{schedule}</Text></View>
        <View style={styles.detailRow}><Icon name="Refresh/16/Default" color={colors.neutral400} /><Text style={styles.detail}>{repeat}</Text></View>
        <View style={styles.detailRow}><Icon name="Navigation/16/Default" color={colors.neutral400} /><Text style={styles.detail}>{location}</Text></View>
        <View style={styles.detailRow}><Icon name="File/16/Default" color={colors.neutral400} /><Text style={styles.detail}>{memo}</Text></View>
      </View>
      <View style={styles.actions}>
        <Pressable accessibilityRole="button" onPress={onEdit} style={styles.edit}><Text style={styles.editText}>수정</Text></Pressable>
        <Pressable accessibilityRole="button" onPress={onSubmit} style={styles.submit}><Text style={styles.submitText}>등록</Text></Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { width: '100%', padding: spacing.xl, gap: spacing.lg, borderRadius: radius.card, overflow: 'hidden' },
  topRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  types: { flexDirection: 'row', gap: spacing.xs },
  close: { fontSize: 24, color: colors.neutral400 },
  content: { gap: spacing.sm },
  title: { ...typography.cardTitle, color: colors.neutral900 },
  detailRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  detail: { ...typography.cardBody, color: colors.neutral600 },
  actions: { flexDirection: 'row', gap: spacing.xs, alignItems: 'center' },
  edit: { flex: 1, height: 41, borderRadius: radius.pill, backgroundColor: colors.glassStrong, alignItems: 'center', justifyContent: 'center' },
  submit: { flex: 1, height: 41, borderRadius: radius.pill, backgroundColor: colors.main, alignItems: 'center', justifyContent: 'center' },
  editText: { ...typography.button, color: colors.neutral600 },
  submitText: { ...typography.button, color: colors.white }
});
