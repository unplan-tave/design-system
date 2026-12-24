import { Pressable, StyleSheet, Text, View } from 'react-native';
import { InputCard, type InputCardProps } from './InputCard';
import { MessageInput, type MessageInputProps } from './MessageInput';
import { TextField } from './DesignComponents';
import { Icon } from './Icon';
import { colors, radius, spacing, typography } from '../tokens';

type Fields = { title: string; schedule: string; location: string; memo: string };
export type InputProps =
  | ({ variant: 'messageInput' } & MessageInputProps)
  | ({ variant: 'card' } & InputCardProps)
  | {
      variant?: 'default' | 'cardEdit';
      values: Fields;
      onChange: (field: keyof Fields, value: string) => void;
      onClose?: () => void;
      onSubmit?: () => void;
    };

export function Input(props: InputProps) {
  if (props.variant === 'messageInput') return <MessageInput {...props} />;
  if (props.variant === 'card') return <InputCard {...props} />;
  const { values, onChange, onClose, onSubmit } = props;
  const fields: { key: keyof Fields; label: string; icon: 'Calendar/16/Default' | 'Navigation/16/Default' | 'File/16/Default' }[] = [
    { key: 'schedule', label: '일정 시간', icon: 'Calendar/16/Default' },
    { key: 'location', label: '장소', icon: 'Navigation/16/Default' },
    { key: 'memo', label: '메모', icon: 'File/16/Default' }
  ];
  return <View style={styles.root}>
    <View style={styles.header}>
      <Text style={styles.heading}>{props.variant === 'cardEdit' ? '일정 수정' : '일정 추가'}</Text>
      <Pressable accessibilityRole="button" accessibilityLabel="닫기" onPress={onClose}><Icon name="Close/24/Default" /></Pressable>
    </View>
    <TextField value={values.title} placeholder="일정 제목" onChangeText={v => onChange('title', v)} variant="title" />
    {fields.map(f => <TextField key={f.key} value={values[f.key]} placeholder={f.label}
      onChangeText={v => onChange(f.key, v)} variant="detail" icon={<Icon name={f.icon} />} />)}
    <Pressable accessibilityRole="button" onPress={onSubmit} style={styles.submit}><Text style={styles.submitText}>등록</Text></Pressable>
  </View>;
}

const styles = StyleSheet.create({
  root: { padding: spacing.xl, gap: spacing.lg, borderRadius: radius.card, backgroundColor: colors.glass },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  heading: { ...typography.cardTitle, color: colors.neutral900 },
  submit: { height: 41, borderRadius: radius.pill, backgroundColor: colors.main, justifyContent: 'center', alignItems: 'center' },
  submitText: { ...typography.button, color: colors.white }
});
