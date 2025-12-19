# UI Test 프로젝트

16개 UI 요소를 순차적으로 추가하는 React + MUI 프로젝트입니다.

## 프로젝트 구조

```
ui_test/
├── src/
│   ├── components/
│   │   ├── sections/      # UI 섹션별 컴포넌트 (여기에 섹션 추가)
│   │   └── ui/            # 개별 UI 요소 컴포넌트 (재사용 가능한 UI)
│   ├── styles/            # CSS 스타일 파일
│   ├── App.jsx            # 메인 애플리케이션
│   ├── main.jsx           # 엔트리 포인트 (ThemeProvider 적용)
│   ├── theme.js           # MUI 테마 설정
│   └── index.css          # 기본 CSS 초기화
├── package.json
└── vite.config.js
```

## 설치된 패키지

- React 19.2.0
- MUI (Material-UI) 7.3.6
- Emotion (CSS-in-JS)
- React Router DOM 7.10.1
- Vite 7.2.4

## 실행 방법

```bash
# 개발 서버 실행
npm run dev

# 프로덕션 빌드
npm run build

# 프로덕션 미리보기
npm run preview
```

## 섹션 추가 방법

### 1. 섹션 컴포넌트 생성

`src/components/sections/` 디렉토리에 새 섹션 컴포넌트를 만듭니다.

예시: `src/components/sections/Section01.jsx`

```jsx
import { Box, Typography, Paper } from '@mui/material';

/**
 * Section 1: 버튼 UI 요소
 */
function Section01() {
  return (
    <Paper elevation={2} sx={{ p: 4, borderRadius: 2 }}>
      <Typography variant="h5" component="h2" sx={{ mb: 3 }}>
        Section 1: 버튼
      </Typography>

      {/* 여기에 UI 요소를 추가하세요 */}
    </Paper>
  );
}

export default Section01;
```

### 2. App.jsx에 섹션 추가

`src/App.jsx` 파일을 열고 섹션을 임포트하여 추가합니다.

```jsx
import Section01 from './components/sections/Section01';

// ...

<Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
  <Section01 />
  {/* 다음 섹션을 여기에 추가 */}
</Box>
```

## 개발 가이드

### 디자인 시스템 준수사항

1. **MUI 컴포넌트 사용**: 모든 UI는 MUI 컴포넌트 기반으로 작성
2. **sx 속성 활용**: 스타일링은 가능한 sx 속성 사용
3. **반응형 디자인**: `{ xs: value, md: value }` 형태로 반응형 설정
4. **Grid 시스템**: `size={{ xs: 12, md: 6 }}` 형태로 사용

### 코드 컨벤션

- 함수명: camelCase
- 컴포넌트명: PascalCase
- 파일명: PascalCase (컴포넌트) / kebab-case (유틸리티)
- Props 주석 작성 필수

## 현재 상태

- ✅ 프로젝트 기본 구조 생성
- ✅ MUI 테마 설정 완료
- ✅ 깔끔한 레이아웃 구성
- ⏳ 섹션 추가 대기 중

## 다음 단계

1. `src/components/sections/Section01.jsx` 생성
2. 첫 번째 UI 요소 구현
3. `App.jsx`에 섹션 추가
4. 테스트 및 확인
5. 다음 섹션 반복 추가 (총 16개)
