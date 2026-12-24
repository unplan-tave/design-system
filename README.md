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

## Figma v2 동기화

[Figma 디자인 시스템](https://www.figma.com/design/jMT5EeslV5aJqUZ3hPXvzu/TAVE--Unplan-?node-id=5760-56912)의 변수와 스타일을 반영합니다. 이름에 `(v1)`이 포함된 항목은 패키지에서 제외합니다.

- `figmaVariables`, `figmaTextStyles`, `figmaPaintStyles`, `figmaEffectStyles`, `figmaGridStyles`는 `@unplan/ui/tokens`에서 가져올 수 있습니다.
- `Icon`과 `BrandAsset`은 Figma에서 내보낸 SVG를 사용합니다. 앱에서 `react-native-svg` 15를 설치하세요.
- `figmaIcons`, `figmaBrandAssets`에서 사용 가능한 이름과 크기를 확인할 수 있습니다.
- `ScheduleCard`와 `FigmaComponent`는 Figma 벡터 그래픽 위에 네이티브 텍스트를 표시합니다. 고정 크기 변형이며 텍스트 변경 시 필요한 경우 `textStyles`로 위치와 폭을 조정하세요.
- `figmaScenes`에서 텍스트 레이어 ID를 확인해 `textOverrides`에 전달할 수 있습니다.
- `design/figma-components.json`은 컴포넌트와 변형의 사양 목록입니다.

```tsx
import { AIFeature, Icon, ScheduleCard, figmaScenes } from '@unplan/ui';
import { figmaVariables, figmaTextStyles } from '@unplan/ui/tokens';

<Icon name="Calendar/24/Default" />
<AIFeature feature="briefing" selected onPress={openBriefing} />
<ScheduleCard
  variant="Card/Daily/Progress"
  textOverrides={{ [figmaScenes['Card/Daily/Progress'].texts[0].id]: '팀 회의' }}
/>
```

Pretendard 및 SUIT 글꼴은 앱에서 등록해야 합니다. SVG 필터와 글꼴 렌더링은 플랫폼별로 확인하세요.
