import { useEffect, type ReactNode } from 'react';
import { Image, Pressable, StyleSheet, Text, TextInput, View, type TextInputProps, type ViewStyle, type StyleProp } from 'react-native';
import { colors, radius, spacing, typography } from '../tokens';
import { featureImages, personalTagColors } from '../assets/featureImages';
import { figmaBackgrounds } from '../assets/backgrounds';
import { uiIcons } from '../assets/uiIcons';
import { SvgXml } from 'react-native-svg';
import { CardType } from './CardType';
import { Icon } from './Icon';

function Glyph({ name, size = 24 }: { name: keyof typeof uiIcons; size?: number }) {
  return <SvgXml xml={uiIcons[name]} width={size} height={size} />;
}

export type TextFieldProps = TextInputProps & {
  variant?: 'title' | 'detail';
  icon?: ReactNode;
  trailing?: ReactNode;
  containerStyle?: StyleProp<ViewStyle>;
};

export function TextField({ variant = 'title', icon, trailing, containerStyle, style, ...props }: TextFieldProps) {
  const title = variant === 'title';
  return <View style={[s.field, title && s.titleField, containerStyle]}>
    {icon}
    <TextInput placeholderTextColor={colors.neutral400} {...props}
      style={[title ? typography.cardTitle : typography.button, s.fieldText, style]} />
    {trailing}
  </View>;
}

export type RequestListProps = {
  title: string;
  details?: string[];
  variant?: 'success' | 'canceled' | 'checkbox';
  checked?: boolean;
  onToggle?: () => void;
};

export function RequestList({ title, details = [], variant = 'success', checked = false, onToggle }: RequestListProps) {
  return <View style={[s.request, variant === 'success' && s.requestSuccess]}>
    {variant === 'checkbox' && <Pressable accessibilityRole="checkbox" accessibilityState={{ checked }} onPress={onToggle}>
      <Icon name={checked ? 'CheckBox/20/Selected' : 'CheckBox/20/Default'} />
    </Pressable>}
    <View style={s.requestContent}>
      <Text style={s.requestTitle}>{title}</Text>
      {details.map((detail, index) => <View key={index} style={s.detailRow}>
        <Icon name={index === 0 ? 'Calendar/16/Default' : index === 1 ? 'Refresh/16/Default' : 'File/16/Default'} />
        <Text style={s.detailText}>{detail}</Text>
      </View>)}
    </View>
    {variant !== 'checkbox' && <Text style={[s.status, { color: variant === 'success' ? colors.mainDark : colors.neutral400 }]}>
      {variant === 'success' ? '완료' : '취소'}
    </Text>}
  </View>;
}

export type AIFeatureProps = {
  feature: 'briefing' | 'recommend' | 'edit' | 'add';
  selected?: boolean;
  label?: string;
  onPress?: () => void;
};

const featureLabels = { briefing: '일정 브리핑', recommend: '지금 할 일 추천', edit: '일정 수정/재조정', add: '일정/할 일 추가' };
const featureImageKeys = {
  briefing: ['briefing', 'briefingSelected'],
  recommend: ['recommend', 'recommendSelected'],
  edit: ['edit', 'editSelected'],
  add: ['add', 'addSelected']
} as const;

export function AIFeature({ feature, selected = false, label, onPress }: AIFeatureProps) {
  const image = featureImages[featureImageKeys[feature][selected ? 1 : 0]];
  const text = label ?? featureLabels[feature];
  return <Pressable accessibilityRole="button" accessibilityLabel={text} accessibilityState={{ selected }} onPress={onPress}
    style={[s.feature, selected ? s.featureSelected : s.featureDefault]}>
    <Image source={{ uri: image }} style={s.featureImage} />
    {selected && <Text style={s.featureLabel}>{text}</Text>}
  </Pressable>;
}

export function Toast({ message, actionLabel, onAction, onDismiss }: {
  message: string; actionLabel?: string; onAction?: () => void; onDismiss?: () => void;
}) {
  useEffect(() => {
    if (!onDismiss) return;
    const timer = setTimeout(onDismiss, 3000);
    return () => clearTimeout(timer);
  }, [onDismiss]);
  return <View accessibilityRole="alert" style={s.toast}>
    <Icon name="WarningBadge/24/Default" color={colors.white} />
    <Text style={s.toastText}>{message}</Text>
    {(actionLabel || onDismiss) && <Pressable accessibilityRole="button" onPress={actionLabel ? onAction : onDismiss}>
      {actionLabel ? <Text style={s.toastAction}>{actionLabel}</Text> : <Glyph name="toastClose" size={24} />}
    </Pressable>}
  </View>;
}

export function DailyMemo({ filled = false, label, onPress }: { filled?: boolean; label?: string; onPress?: () => void }) {
  return <Pressable accessibilityRole="button" onPress={onPress} style={[s.memo, !filled && s.memoAdd]}>
    {!filled && <Glyph name="memo" size={16} />}
    <Text style={[typography.captionXS, { color: filled ? colors.neutral700 : colors.neutral400 }]}>
      {label ?? (filled ? '날짜별 메모' : '날짜별 메모 추가')}
    </Text>
  </Pressable>;
}

export function HomeQueueCard({ title, duration, due, onPress }: {
  title: string; duration: string; due: string; onPress?: () => void;
}) {
  return <Pressable accessibilityRole="button" onPress={onPress} style={s.queueCard}>
    <View style={s.queueTop}><Glyph name="queue" size={16} />
      <Text numberOfLines={1} style={s.queueTitle}>{title}</Text>
    </View>
    <Text style={s.queueDetail}>{duration}{'\n'}{due}</Text>
  </Pressable>;
}

export type PersonalTagColor = keyof typeof personalTagColors;
export function PersonalTag({ label, color = 'Default', variant = 'calendar' }: {
  label: string; color?: PersonalTagColor; variant?: 'calendar' | 'search';
}) {
  const tint = personalTagColors[color];
  return <View style={[s.tag, variant === 'calendar' ? { backgroundColor: tint } : s.searchTag]}>
    {variant === 'search' && <View style={[StyleSheet.absoluteFill, { backgroundColor: tint, opacity: 0.15 }]} />}
    <Text style={[s.tagText, { color: color === 'Default' ? colors.neutral600 : variant === 'calendar' ? colors.white : tint }]}>{label}</Text>
  </View>;
}

export function Background({ variant = 'Blue', children, style }: {
  variant?: 'Blue' | 'White' | 'Dim'; children?: ReactNode; style?: StyleProp<ViewStyle>;
}) {
  return <View style={[s.background, style]}>
    <Image source={{ uri: figmaBackgrounds[variant] }} resizeMode="cover" style={StyleSheet.absoluteFill} />
    {children}
  </View>;
}

export type CurrentPinState = 'Ongoing' | 'Ended' | 'Paused' | 'Upcoming';
const pinLabels = { Ongoing: '현재 진행 중', Ended: '종료', Paused: '잠깐 휴식 중', Upcoming: '곧 시작' };
const pinActions = {
  Ongoing: ['일정 완료', '잠깐 휴식'], Ended: ['시간 연장', '일정 완료'],
  Paused: ['일정 완료', '다시 시작'], Upcoming: ['일정 수정', '바로 시작']
};

export function CurrentPinTime({ label, value }: { label: string; value: string }) {
  return <View><Text style={s.detailText}>{label}</Text><Text style={s.requestTitle}>{value}</Text></View>;
}

export function CurrentPin({ state, title, timeLabel, timeValue, onFirstAction, onSecondAction }: {
  state: CurrentPinState; title: string; timeLabel: string; timeValue: string;
  onFirstAction?: () => void; onSecondAction?: () => void;
}) {
  return <View style={s.pin}>
    <Image source={{ uri: figmaBackgrounds[state] }} resizeMode="stretch" style={StyleSheet.absoluteFill} />
    <Text style={s.pinStatus}>{pinLabels[state]}</Text>
    <Text style={s.pinTitle}>{title}</Text>
    <CurrentPinTime label={timeLabel} value={timeValue} />
    <View style={s.pinActions}>
      {pinActions[state].map((label, i) => <Pressable key={label} accessibilityRole="button"
        onPress={i === 0 ? onFirstAction : onSecondAction} style={s.pinButton}>
        <Text style={{ color: i === 0 ? colors.white : colors.neutral600 }}>{label}</Text>
      </Pressable>)}
    </View>
  </View>;
}

export function Header({ variant = 'Page', title, onBack, onCancel, onDone, searchProps, actions }: {
  variant?: 'Sheet 2' | 'Sheet 1' | 'Page' | 'Home' | 'AI CHAT' | 'Search';
  title?: string; onBack?: () => void; onCancel?: () => void; onDone?: () => void;
  searchProps?: TextInputProps; actions?: ReactNode;
}) {
  const sheet = variant === 'Sheet 1' || variant === 'Sheet 2';
  return <View style={[s.header, variant === 'Page' && s.pageHeader]}>
    {variant === 'Search' ? <View style={s.searchBar}><Glyph name="headerSearch" />
      <TextInput placeholder="일정 카드 검색" placeholderTextColor={colors.neutral400} {...searchProps} style={s.searchInput} />
    </View> : <>
      {variant === 'Page' && <Pressable accessibilityRole="button" accessibilityLabel="뒤로" onPress={onBack}><Icon name="ArrowLeft/24/Default" /></Pressable>}
      {variant === 'Sheet 2' && <Pressable accessibilityRole="button" onPress={onCancel}><Text style={s.detailText}>취소</Text></Pressable>}
      {title != null && <Text style={[s.headerTitle, variant === 'Home' && s.homeTitle]}>{title}</Text>}
      {sheet && <Pressable accessibilityRole="button" onPress={onDone}><Text style={s.headerDone}>완료</Text></Pressable>}
      {variant === 'Home' && !actions && <View style={s.detailRow}><Glyph name="headerHome1" /><Glyph name="headerHome2" /></View>}
      {actions}
    </>}
  </View>;
}

export function Card({ title, details = [], type = 'pin', children }: {
  title: string; details?: string[]; type?: 'pin' | 'repeat' | 'queue'; children?: ReactNode;
}) {
  return <View style={s.card}>
    <CardType variant={type} />
    <Text style={s.cardTitle}>{title}</Text>
    {details.map((d, i) => <Text key={i} style={s.detailText}>{d}</Text>)}
    {children}
  </View>;
}

const s = StyleSheet.create({
  field: { minHeight: 32, flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8, backgroundColor: 'rgba(255, 255, 255, 0.6)' },
  titleField: { minHeight: 36, paddingVertical: 6 },
  fieldText: { color: colors.neutral900, padding: 0, flexShrink: 1 },
  request: { minHeight: 60, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8, flexDirection: 'row', alignItems: 'center', gap: 8 },
  requestSuccess: { backgroundColor: 'rgba(36, 141, 254, 0.2)' },
  requestContent: { flex: 1, gap: 8 }, requestTitle: { ...typography.bodyM, fontWeight: '500', color: colors.neutral900 },
  detailRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  detailText: { ...typography.button, fontWeight: '400', color: colors.neutral500 },
  status: { ...typography.captionXS }, feature: { flexDirection: 'row', alignItems: 'center', borderRadius: radius.pill, minHeight: 52, overflow: 'hidden' },
  featureDefault: { width: 52, justifyContent: 'center', backgroundColor: 'rgba(255,255,255,0.3)' },
  featureSelected: { paddingHorizontal: 8, gap: 4, backgroundColor: colors.glassStrong },
  featureImage: { width: 36, height: 36 }, featureLabel: { ...typography.button, color: colors.mainDark },
  toast: { minHeight: 50, padding: 12, borderRadius: radius.medium, backgroundColor: colors.neutral600, flexDirection: 'row', alignItems: 'center', gap: 10 },
  toastText: { ...typography.bodyM, color: colors.white, flex: 1 }, toastAction: { ...typography.bodyM, color: colors.neutral300 },
  memo: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 4, borderRadius: 6, backgroundColor: colors.neutral300 },
  memoAdd: { backgroundColor: colors.neutral200, gap: 4 },
  queueCard: { width: 112, height: 94, paddingHorizontal: 10, paddingVertical: 8, borderRadius: radius.medium, backgroundColor: colors.glass, justifyContent: 'space-between' },
  queueTop: { gap: 2 }, queueTitle: { ...typography.button, fontWeight: '600', lineHeight: 19.6, color: colors.neutral800 },
  queueDetail: { ...typography.captionXS, lineHeight: 16.8, color: colors.neutral600 },
  tag: { alignSelf: 'flex-start', paddingHorizontal: 4, borderRadius: 5, overflow: 'hidden' },
  searchTag: { backgroundColor: 'transparent' }, tagText: { ...typography.captionXS },
  background: { flex: 1, overflow: 'hidden' },
  pin: { minHeight: 200, padding: 14, borderRadius: radius.card, overflow: 'hidden', gap: 4 },
  pinStatus: { ...typography.captionXS, color: colors.white }, pinTitle: { ...typography.titleS, color: colors.white },
  pinActions: { flexDirection: 'row', gap: 8, marginTop: 'auto' },
  pinButton: { height: 36, borderRadius: 30, paddingHorizontal: 22, justifyContent: 'center', backgroundColor: colors.glass },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.md },
  homeTitle: { fontFamily: 'Barlow', fontWeight: '600' },
  pageHeader: { paddingTop: 64 }, headerTitle: { ...typography.titleS, color: colors.neutral900, flexShrink: 1 },
  headerDone: { ...typography.button, color: colors.mainDark },
  searchBar: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 15, backgroundColor: colors.neutral200 },
  searchInput: { flex: 1, padding: 0, ...typography.bodyS, color: colors.neutral900 },
  card: { width: 200, paddingHorizontal: 14, paddingVertical: 11, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.3)', gap: 4 },
  cardTitle: { ...typography.titleS, color: colors.neutral900 }
});

