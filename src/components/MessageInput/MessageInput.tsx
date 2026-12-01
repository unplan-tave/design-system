import { Pressable, StyleSheet, Text, TextInput, View, type TextInputProps } from 'react-native';
import { colors, radius, spacing, typography } from '../../tokens';
export type MessageInputProps = Omit<TextInputProps, 'onSubmitEditing' | 'returnKeyType'> & { onSend: () => void; sendLabel?: string; disabled?: boolean };
export function MessageInput({ onSend, sendLabel = '전송', disabled = false, style, ...inputProps }: MessageInputProps) {
  const canSend = !disabled && Boolean(inputProps.value?.toString().trim());
  return <View style={[styles.container, disabled && styles.disabled]}>
    <TextInput accessibilityLabel={inputProps.accessibilityLabel ?? '메시지 입력'} editable={!disabled} placeholder="메시지를 입력하세요"
      placeholderTextColor={colors.neutral500} returnKeyType="send" style={[styles.input, style]} {...inputProps} />
    <Pressable accessibilityRole="button" accessibilityLabel={sendLabel} accessibilityState={{ disabled: !canSend }} disabled={!canSend}
      onPress={onSend} style={({ pressed }) => [styles.sendButton, !canSend && styles.sendDisabled, pressed && styles.pressed]}>
      <Text style={styles.sendText}>{sendLabel}</Text>
    </Pressable>
  </View>;
}
const styles = StyleSheet.create({
  container: { minHeight: 52, flexDirection: 'row', alignItems: 'center', paddingLeft: spacing.lg, paddingRight: spacing.xs, borderRadius: radius.lg, borderWidth: StyleSheet.hairlineWidth, borderColor: colors.neutral300, backgroundColor: colors.white },
  input: { flex: 1, minHeight: 48, paddingVertical: spacing.sm, color: colors.neutral900, ...typography.body },
  sendButton: { minHeight: 40, paddingHorizontal: spacing.md, borderRadius: radius.md, backgroundColor: colors.accent, alignItems: 'center', justifyContent: 'center' },
  sendDisabled: { opacity: 0.4 }, sendText: { ...typography.caption, color: colors.white, fontWeight: '600' }, disabled: { opacity: 0.55 }, pressed: { opacity: 0.75 }
});
