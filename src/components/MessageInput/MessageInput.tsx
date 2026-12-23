import { Pressable, StyleSheet, Text, TextInput, View, type TextInputProps } from 'react-native';
import { colors, radius, spacing, typography } from '../../tokens';
import { Chip } from '../Chip';
import { Icon } from '../Icon';
import { SvgXml } from 'react-native-svg';
import { uiIcons } from '../../assets/uiIcons';

export type MessageInputProps = Omit<TextInputProps, 'onSubmitEditing' | 'returnKeyType'> & {
  onSend: () => void;
  suggestions?: string[];
  onSuggestionPress?: (suggestion: string) => void;
  showSuggestions?: boolean;
  showParser?: boolean;
  parserTitle?: string;
  parserDate?: string;
  onExpandParser?: () => void;
  onAddParser?: () => void;
};

export function MessageInput({
  onSend,
  suggestions = ['선택지 1', '선택지 2', '선택지 3'],
  onSuggestionPress,
  showSuggestions = true,
  showParser = true,
  parserTitle = '제목',
  parserDate = '2026년 11월 27일 21시',
  onExpandParser,
  onAddParser,
  style,
  value,
  ...inputProps
}: MessageInputProps) {
  const canSend = Boolean(value?.toString().trim());
  return (
    <View style={styles.root}>
      {showSuggestions && suggestions.length > 0 && (
        <View style={styles.chips}>
          {suggestions.map((suggestion, index) => (
            <Chip
              key={suggestion + index}
              label={suggestion}
              onPress={() => onSuggestionPress?.(suggestion)}
            />
          ))}
        </View>
      )}
      {showParser && (
        <View style={styles.parser}>
          <View style={styles.parserText}>
            <Text style={styles.parserTitle}>{parserTitle}</Text>
            <Text style={styles.parserDate}>{parserDate}</Text>
          </View>
          <View style={styles.parserActions}>
            <Pressable accessibilityRole="button" accessibilityLabel="파서 펼치기" onPress={onExpandParser} style={styles.iconButton}>
              <Icon name="Expand/24/Default" size={18} />
            </Pressable>
            <Pressable accessibilityRole="button" accessibilityLabel="파서에 항목 추가" onPress={onAddParser} style={styles.iconButton}>
              <Icon name="Plus/20/Default" size={18} />
            </Pressable>
          </View>
        </View>
      )}
      <View style={styles.inputBar}>
        <View style={styles.leadingGlyph}><Icon name="Plus/24/Default" /></View>
        <TextInput
          accessibilityLabel={inputProps.accessibilityLabel ?? '메시지 입력'}
          placeholder=""
          placeholderTextColor={colors.neutral900}
          returnKeyType="send"
          style={[styles.input, style]}
          value={value}
          {...inputProps}
        />
        <Pressable accessibilityRole="button" accessibilityLabel="전송" disabled={!canSend} onPress={onSend} style={({ pressed }) => [styles.sendButton, !canSend && styles.sendDisabled, pressed && styles.pressed]}>
          <SvgXml xml={uiIcons.send} width={41} height={41} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { width: '100%', gap: spacing.md },
  chips: { flexDirection: 'row', alignItems: 'stretch', gap: spacing.xs },
  parser: {
    minHeight: 66,
    width: '100%',
    paddingLeft: spacing.xl,
    paddingRight: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: radius.card,
    backgroundColor: colors.glassStrong,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    shadowColor: colors.white,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.7,
    shadowRadius: 6,
    elevation: 2
  },
  parserText: { gap: spacing.xs },
  parserTitle: { ...typography.bodyS, fontWeight: '500', color: colors.neutral700 },
  parserDate: { ...typography.captionXS, color: colors.neutral500 },
  parserActions: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  iconButton: { width: 32, height: 32, padding: 6, borderRadius: radius.small, backgroundColor: colors.glassSoft, alignItems: 'center', justifyContent: 'center' },
  iconGlyph: { color: colors.neutral600, fontSize: 18, lineHeight: 20 },
  inputBar: {
    height: 60,
    width: '100%',
    paddingLeft: 18,
    paddingRight: 13,
    paddingVertical: 10,
    borderRadius: radius.card,
    backgroundColor: colors.glass,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: colors.white,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 8,
    elevation: 3
  },
  leadingGlyph: { width: 36, alignItems: 'center', justifyContent: 'center' },
  input: { flex: 1, minWidth: 0, paddingHorizontal: spacing.sm, color: colors.neutral900, ...typography.bodyM },
  sendButton: { width: 41, height: 41, borderRadius: 21, backgroundColor: colors.main, alignItems: 'center', justifyContent: 'center' },
  sendGlyph: { fontSize: 22, color: colors.white },
  sendDisabled: { opacity: 0.5 },
  pressed: { opacity: 0.75 }
});
