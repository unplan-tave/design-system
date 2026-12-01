# @unplan/ui

Unplan의 Expo / React Native 앱에서 공통 UI 컴포넌트와 디자인 토큰을 사용하는 패키지입니다.

> AI 탭 컴포넌트는 Figma 사양 기반 초안입니다. SUIT/Pretendard 폰트 등록과 아이콘 자산 연결을 앱 환경에서 확인한 뒤 배포하세요.

## 기술 기준

- Expo SDK 56, React Native, React 19
- TypeScript
- React Native `StyleSheet`와 TypeScript 디자인 토큰
- Expo Router 앱에서 사용
- `react`와 `react-native`는 앱이 제공하는 peer dependency

네비게이션, 서버 상태, API, 인증, 스토리지 기능은 UI 패키지의 책임이 아니므로 포함하지 않습니다.

## 설치

```sh
npm install @unplan/ui
```

조직의 npm 접근 권한과 공개 범위에 따라 설치 전 npm 인증이 필요할 수 있습니다. 현재 패키지 코드는 TypeScript 원본을 Expo Metro가 처리하는 구성입니다.

## 사용

```tsx
import { Button, CardType, Chip, InputCard, Message, MessageInput } from '@unplan/ui';
import { colors, spacing } from '@unplan/ui/tokens';
```

```tsx
<Button label="계속" onPress={handleContinue} />
<Chip label="아이디어 정리" />
<Message variant="left" text="좋은 점심이에요! 무엇을 도와드릴까요?" />
<Message variant="right" text="내일 회의 일정을 추가해줘" />
<CardType variant="pin" />
<InputCard title="팀플 회의" location="강남역" memo="발표자료 챙기기" />
<MessageInput value={message} onChangeText={setMessage} onSend={sendMessage} />
```

## 구조

```text
src/
├── components/       # 재사용 가능한 UI 단위
├── patterns/         # 제품 영역에 종속된 조합 패턴
│   └── ai/           # AI 탭 배치 가이드
├── tokens/           # 색상, 간격, 타이포그래피 등 원시 토큰
└── index.ts          # 공개 컴포넌트 API
```

## 컴포넌트 기준

- 컴포넌트는 자체 크기, 내부 패딩, 상태와 변형을 소유합니다.
- 화면 위치, 하단 세이프 에어리어, 화면 바깥 여백은 앱 화면에서 관리합니다.
- AI 탭 전용 상·하단 배치는 공용 컴포넌트로 승격하지 않고 앱의 화면 레이아웃 또는 별도 패턴으로 관리합니다.
- AI 탭 컴포넌트의 원본은 [Figma AI 섹션](https://www.figma.com/design/jMT5EeslV5aJqUZ3hPXvzu/TAVE--Unplan-?node-id=5959-69950&m=dev)입니다.
- `src/tokens/typography.ts`의 SUIT/Pretendard 글꼴은 앱에서 실제 폰트 파일로 등록해야 합니다.

## 웹 미리보기

레포의 Expo 웹 프리뷰는 `preview/`에 있습니다. 컴포넌트와 디자인 토큰을 실제 패키지에서 가져와 렌더링합니다.

로컬 실행:

```sh
cd preview
npm install
npm run web
```

`main` 브랜치의 컴포넌트 또는 프리뷰 변경은 GitHub Actions로 정적 빌드되어 GitHub Pages에 배포됩니다. 첫 배포 전에 레포의 **Settings → Pages → Build and deployment → Source**를 **GitHub Actions**로 설정해야 합니다. 이후 배포 주소는 GitHub Actions의 `Deploy UI preview` 실행 결과에서 확인할 수 있습니다.

## 개발

```sh
npm install
npm run typecheck
npm pack --dry-run
```

## 배포

1. `package.json`의 버전을 올립니다(SemVer).
2. `npm pack --dry-run`으로 배포 파일 목록을 확인합니다.
3. npm 계정의 `@unplan` 스코프 게시 권한과 공개 범위를 확인합니다.
4. 인증된 계정으로 `npm publish`를 실행합니다.

첫 배포는 팀의 게시 권한 및 패키지 공개 범위 확인 후 진행하세요. `.npmrc`의 인증 토큰은 저장소에 커밋하지 않습니다.

## 기여

- 공개 API는 `src/index.ts`에서 명시적으로 export합니다.
- 컴포넌트마다 props 타입을 제공하고, 불필요한 앱 상태·네트워크 의존성을 두지 않습니다.
- 변경은 작은 단위로 PR에 올리고, 사용 예시와 Figma 사양을 함께 갱신합니다.
