# React Web Router Stack Navigation 비교용 Monorepo

이 저장소는 **모바일 앱 스타일 Stack Navigation** 관점으로 React 기반 웹 라우팅 기술을 직접 비교하기 위한 POC입니다.

## 구성

- `apps/stackflow-demo`: Stackflow 기반
- `apps/react-router-stack-demo`: React Router + 커스텀 Stack Cache
- `apps/ssgoi-demo`: SSGOI 스타일(상태 기반 스택 라우터) POC
- `apps/wouter-stack-demo`: Wouter + 커스텀 Stack Cache
- `packages/shared-ui`: 공통 더미 데이터

## 왜 이런 구조인가?

1. **Stack Navigation 보장**: 이전 화면을 unmount하지 않고 숨김 처리하여 상태 유지 여부를 비교 가능.
2. **Monorepo**: 동일한 페이지 시나리오를 기술별로 나란히 구현해 공정한 비교 가능.
3. **주요 앱 클론 시나리오 포함**: Instagram/Airbnb/Messenger 스타일 이동 흐름을 더미 화면으로 재현.

## 공통 비교 시나리오

- 홈 피드
- 포스트 상세
- 작성자 프로필
- 뒤로가기 시 이전 화면 상태 유지 확인

## 실행

```bash
pnpm install
pnpm --filter stackflow-demo dev
pnpm --filter react-router-stack-demo dev
pnpm --filter ssgoi-demo dev
pnpm --filter wouter-stack-demo dev
```

## 비교 체크리스트

- Stack push/pop API 단순성
- URL 동기화 난이도
- 화면 전환 애니메이션 내장 여부
- 이전 화면 상태 유지 방식(내장/직접 구현)
- 러닝커브 및 타입 안정성
