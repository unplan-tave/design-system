import { useEffect } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Button, CardType, Chip, InputCard, Message, MessageInput, AIFeature, Icon, ScheduleCard, colors, radius, spacing } from '@unplan/ui';

export default function PreviewScreen() {
  useEffect(() => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=SUIT:wght@300;400;500;600;700&family=Pretendard:wght@400;500;600;700&display=swap';
    document.head.appendChild(link);
    return () => { document.head.removeChild(link); };
  }, []);
  return (
    <ScrollView contentContainerStyle={styles.page}>
      <View style={styles.header}>
        <Text style={styles.eyebrow}>UNPLAN · DESIGN SYSTEM</Text>
        <Text style={styles.title}>AI Components</Text>
        <Text style={styles.description}>Figma 기반 컴포넌트 미리보기</Text>
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Message</Text>
        <View style={styles.messageStage}>
          <Message variant="left" text="좋은 점심이에요! 무엇을 도와드릴까요?" />
          <Message variant="right" text="내일 15시 강남역에서 팀플 회의, 발표자료 챙기기" />
        </View>
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Card type</Text>
        <View style={styles.row}><CardType variant="pin" /><CardType variant="repeat" /><CardType variant="queue" /></View>
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Input · Message Input</Text>
        <View style={styles.inputStage}><MessageInput value="" onChangeText={() => {}} onSend={() => {}} /></View>
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Input · Card</Text>
        <View style={styles.cardStage}><InputCard title="제목" schedule="매주 월· 수·금 09:00 ~ 10:00" location="강남역" memo="발표자료 챙기기" /></View>
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Button & Chip</Text>
        <View style={styles.row}><Chip label="선택지 1" /><Chip label="선택지 2" /><Button label="등록" onPress={() => {}} /></View>
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Figma v2</Text>
        <View style={styles.row}>
          <Chip label="선택지" selected />
          <AIFeature feature="briefing" selected />
          <Icon name="Calendar/24/Default" />
          <ScheduleCard variant="Card/Daily/Progress" />
        </View>
      </View>
      <Text style={styles.note}>화면 배경은 컴포넌트의 글래스 효과를 확인하기 위한 샘플입니다. 최종 제품 토큰과 비교해 보세요.</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { minHeight: '100%', padding: 32, paddingBottom: 64, backgroundColor: '#37383B', gap: 28, maxWidth: 1100, width: '100%', alignSelf: 'center' },
  header: { paddingBottom: 4, gap: 8 },
  eyebrow: { color: '#A4A7AD', fontSize: 12, letterSpacing: 2, fontWeight: '600' },
  title: { color: '#FFFFFF', fontSize: 34, fontWeight: '700' },
  description: { color: '#C4C6CA', fontSize: 15 },
  section: { gap: 14 },
  sectionTitle: { color: '#FFFFFF', fontSize: 18, fontWeight: '600' },
  messageStage: { minHeight: 150, padding: 20, gap: 10, justifyContent: 'center', backgroundColor: '#44464A', borderRadius: radius.medium },
  row: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: spacing.sm },
  inputStage: { padding: 16, gap: 12, backgroundColor: '#44464A', borderRadius: radius.medium },
  cardStage: { maxWidth: 380, padding: 12, borderRadius: radius.medium, backgroundColor: '#44464A' },
  note: { color: '#B4B7BD', fontSize: 13, lineHeight: 20 }
});
