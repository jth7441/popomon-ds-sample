# Popomon UI (샘플)

스토리북 보기: https://jth7441.github.io/popomon-ds-sample/

포포몬 디자인 시스템(Figma `Design System`)을 React 컴포넌트로 옮긴 샘플입니다.

- React 19 + TypeScript
- Tailwind CSS v4 (`@theme` 토큰)
- Storybook (react-vite)
- 글꼴: Pretendard Variable

## 실행

```bash
npm install
npm run storybook        # http://localhost:6006
npm run build-storybook  # storybook-static/ 에 정적 빌드
npm run typecheck
```

## 구조

```
src/
  styles/tokens.css   디자인 토큰 (Figma 변수와 1:1)
  styles/index.css    Tailwind 진입점
  components/         컴포넌트 + *.stories.tsx
  assets/icons/       아이콘 SVG 151종: stroke/ · filled/ (Figma style 옵션과 같음, 단색은 currentColor)
  assets/graphics/    로고·SNS·카테고리 등 그래픽 SVG
  foundations/        토큰 문서 스토리
  Intro.mdx           Storybook 소개 페이지
  index.ts            전체 export
tools/                아이콘·그래픽 추출/정리 스크립트
```

## 토큰 쓰는 법

Tailwind 기본 색·반경·글자 크기는 꺼 두었습니다. 디자인 시스템 값만 클래스로 쓸 수 있습니다.

| Figma | Tailwind |
| --- | --- |
| Text/Primary | `text-text-primary` |
| Primary/default | `bg-primary`, `text-primary` |
| Border/default | `border-border-default` |
| Spacing/space-16 | `p-4`, `gap-4` (4px 단위) |
| Radius/radius-m | `rounded-m` |
| Web/Body/B2_14 | `text-web-b2` (크기·줄높이·굵기 함께) |

## 참고

- TypeScript는 두 가지를 같이 씁니다. `tsc`(타입 검사)는 TypeScript 7(`@typescript/native`), Storybook이 Props 표를 만들 때 읽는 `typescript` 패키지는 TypeScript 6입니다. 하나라도 빠지면 Docs의 Props 표에 설명·기본값이 나오지 않습니다.
- SNS·결제수단 브랜드 색은 토큰이 아닌 고정값입니다.
- 버튼 아이콘 크기(L 24 / M 20 / S·XS 16)는 Figma 화면 기준으로 정했습니다.
- 샘플용이므로 실제 프로젝트에 맞게 구조·이름을 조정해서 쓰세요.
