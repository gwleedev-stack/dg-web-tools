---
spec_id: SPEC-TOOLS-002
title: DG Web Tools 확장 도구 및 플랫폼 UX 개선 - 구현 계획
version: 1.0.0
created: 2026-03-10
updated: 2026-03-10
author: note
---

# SPEC-TOOLS-002 구현 계획

## 1. 우선순위 및 마일스톤

### P1: etool.kr 미포함 도구 (최우선)
> etool.kr에 있지만 SPEC-TOOLS-001에 빠진 도구. 경쟁 동등성 확보 목적.

**P1-M0: 타입 시스템 확장 (기반 작업)**
- [ ] `ToolCategory` 타입에 `'text' | 'number' | 'web'` 추가 (REQ-TYPE-001)
- [ ] 홈페이지 카테고리 목록에 신규 카테고리 반영
- [ ] `TOOLS_REGISTRY` 등록 패턴 확인 및 신규 도구 추가 (REQ-TYPE-002)

**P1-M1: etool.kr 경쟁 도구**
- [ ] 로또번호 생성기 (REQ-UTIL-001)
  - `crypto.getRandomValues()` 기반 랜덤 생성
  - 1~10세트 동시 생성 옵션
  - 번호 색상 구분 (1~10 노란색, 11~20 파란색 등 로또 공식 색상)
- [ ] 이미지 색상 팔레트 추출기 (REQ-IMAGE-001)
  - Canvas API로 이미지 픽셀 분석
  - k-means 또는 median-cut 알고리즘으로 대표 색상 추출
  - HEX/RGB/HSL 값 복사 기능

### P2: 개발자 유틸리티 도구 (높은 우선순위)
> 핵심 타겟 사용자(웹 개발자)에게 직접적 가치를 제공하는 도구.

**P2-M1: 데이터 포맷 도구**
- [ ] SQL 포매터 (REQ-DEVUTIL-001)
  - sql-formatter 라이브러리 활용
  - SQL 방언 선택 (MySQL, PostgreSQL, SQLite, SQL Server)
  - 인덴트 크기 설정
- [ ] YAML/JSON 변환기 (REQ-DEVUTIL-002)
  - js-yaml 라이브러리 활용
  - 양방향 실시간 변환
  - 유효성 검사 및 오류 위치 표시
- [ ] XML 포매터 (REQ-DEVUTIL-003)
  - DOMParser API로 파싱 및 정렬
  - 유효성 검사 메시지 표시
- [ ] CSV 뷰어/변환기 (REQ-DEVUTIL-004)
  - papaparse 라이브러리 활용
  - 테이블 렌더링 (가상 스크롤 고려)
  - CSV -> JSON, JSON -> CSV 변환

**P2-M2: 웹/네트워크 참조 도구**
- [ ] HTTP 상태 코드 레퍼런스 (REQ-WEB-001)
  - 정적 데이터 (1xx~5xx 전체 코드)
  - 카테고리 필터 + 검색
  - MDN 스타일 설명
- [ ] MIME 타입 레퍼런스 (REQ-WEB-002)
  - 확장자별 MIME 타입 데이터셋
  - 양방향 검색 (확장자 -> MIME, MIME -> 확장자)
- [ ] META 태그 생성기 (REQ-WEB-003)
  - SEO (title, description, canonical)
  - Open Graph (og:title, og:image 등)
  - Twitter Card (twitter:card, twitter:title 등)
  - 코드 미리보기 및 복사
- [ ] URL 파서/빌더 (REQ-WEB-004)
  - `URL` API 활용
  - query parameter 추가/편집/삭제

**P2-M3: CSS/접근성 도구**
- [ ] CSS 그라디언트 생성기 (REQ-DEVUTIL-006)
  - 시각적 색상 스톱 편집기
  - linear/radial/conic 방향 선택
  - CSS 코드 실시간 생성
- [ ] 색상 대비 검사기 (REQ-DEVUTIL-007)
  - WCAG 2.1 대비율 계산 공식 적용
  - AA (4.5:1), AAA (7:1) 판정
  - 색상 조합 제안 기능 (선택적)
- [ ] 코드 미니파이어 (REQ-DEVUTIL-008)
  - HTML: 주석/공백 제거
  - CSS: 주석/공백/불필요한 세미콜론 제거
  - JS: 기본 공백/주석 제거 (고급 미니파이는 범위 외)
- [ ] Cron 표현식 파서 (REQ-DEVUTIL-005)
  - cronstrue 라이브러리 활용
  - 사람 읽기 설명 (한국어)
  - 다음 5회 실행 시간 계산

### P3: 텍스트/문자열 도구 (중간 우선순위)
> 새로운 'text' 카테고리. 개발자 일상 작업 지원.

**P3-M1: 생성기 도구**
- [ ] UUID/ULID 생성기 (REQ-TEXT-001)
  - UUID v4: `crypto.randomUUID()`
  - UUID v7: timestamp 기반 수동 구현
  - ULID: Crockford Base32 인코딩 구현
  - 일괄 생성 (1~100개)
- [ ] 비밀번호 생성기 (REQ-TEXT-002)
  - 길이 설정 (8~128자)
  - 옵션: 대문자, 소문자, 숫자, 특수문자
  - 강도 측정: 엔트로피 기반 (약함/보통/강함/매우 강함)
  - 복수 생성 지원
- [ ] 랜덤 문자열 생성기 (REQ-TEXT-007)
  - 길이 설정, 문자셋 선택
  - 프리셋: 영문, 숫자, 영숫자, HEX, Base64

**P3-M2: 변환기 도구**
- [ ] 케이스 변환기 (REQ-TEXT-003)
  - 5가지 케이스 동시 출력
  - 실시간 변환 (debounce 적용)
- [ ] 슬러그 생성기 (REQ-TEXT-004)
  - 영문: 소문자 + 하이픈 변환
  - 한국어: 초성 기반 로마자 변환 (간이 구현)
  - URL-safe 문자만 허용
- [ ] 문자 이스케이프 (REQ-TEXT-006)
  - HTML 엔티티 변환 (`<` -> `&lt;`)
  - JavaScript 문자열 이스케이프 (`"` -> `\"`)
  - SQL 이스케이프 (`'` -> `''`)
  - 역변환(언이스케이프) 지원

**P3-M3: 마크다운 에디터**
- [ ] 마크다운 에디터 (REQ-TEXT-005)
  - marked 라이브러리 활용
  - 좌우 분할 레이아웃 (에디터 | 미리보기)
  - 기본 툴바 (bold, italic, heading, list, code, link)
  - XSS 방지: DOMPurify 또는 marked sanitize 옵션

**P3-M4: 숫자/수학 도구**
- [ ] 진법 변환기 (REQ-NUM-001)
  - `parseInt()`, `Number.toString()` 활용
  - 2/8/10/16진수 동시 표시
  - 대형 숫자: BigInt 지원
- [ ] Unix 타임스탬프 변환기 (REQ-NUM-002)
  - 현재 시간 자동 표시 (실시간 갱신)
  - 초/밀리초 단위 선택
  - 타임존 선택 지원
- [ ] 바이트 단위 계산기 (REQ-NUM-003)
  - IEC (1024 기반) / SI (1000 기반) 단위 전환
  - Bytes ~ PB 범위 지원

### P4: 플랫폼 UX 개선 (보조 우선순위)
> 전체 사용자 경험 개선. 기존 도구 및 신규 도구에 공통 적용.

**P4-M1: UX 기능**
- [ ] 도구 검색 기능 (REQ-UX-001)
  - 홈페이지 상단 검색바
  - `TOOLS_REGISTRY` 기반 이름/설명 검색
  - 키보드 네비게이션 (방향키 + Enter)
  - 디바운스 적용 (150ms)
- [ ] URL 기반 결과 공유 (REQ-UX-002)
  - 도구 상태 -> URL searchParams 직렬화
  - 페이지 로드 시 searchParams에서 상태 복원
  - "공유 링크 복사" 버튼
- [ ] 최근 본 도구 (REQ-UX-003)
  - localStorage에 slug 배열 저장
  - 최대 10개, FIFO 정책
  - 홈페이지 "최근 본 도구" 섹션 표시
- [ ] 키보드 단축키 (REQ-UX-004)
  - 공통 훅 `useToolKeyboard()` 생성
  - Ctrl+Enter: 실행, Ctrl+Shift+C: 복사, Escape: 초기화
  - 단축키 도움말 표시 (? 키 또는 아이콘)

---

## 2. 기술적 접근

### 2.1 아키텍처 설계

```
src/
├── hooks/
│   ├── useDebounce.ts          # 공통 debounce 훅
│   ├── useToolKeyboard.ts      # 키보드 단축키 훅
│   ├── useToolState.ts         # URL 상태 동기화 훅
│   └── useRecentTools.ts       # 최근 본 도구 훅
├── lib/tools/
│   ├── text/                   # 텍스트 도구 로직
│   ├── number/                 # 숫자 도구 로직
│   ├── developer/              # 개발자 도구 로직 (확장)
│   └── web/                    # 웹 참조 데이터
├── components/tools/
│   ├── ToolSearch.tsx           # 도구 검색 컴포넌트
│   ├── RecentTools.tsx          # 최근 본 도구 컴포넌트
│   └── ShareButton.tsx          # 공유 버튼 컴포넌트
└── app/tools/
    ├── text/...                 # 텍스트 도구 라우트
    ├── number/...               # 숫자 도구 라우트
    └── web/...                  # 웹 참조 도구 라우트
```

### 2.2 공통 패턴

**debounce 처리**:
```typescript
// hooks/useDebounce.ts
function useDebounce<T>(value: T, delay: number = 300): T
```

**URL 상태 동기화**:
```typescript
// hooks/useToolState.ts
function useToolState<T>(key: string, defaultValue: T): [T, (value: T) => void]
// URL searchParams와 자동 동기화
```

**키보드 단축키**:
```typescript
// hooks/useToolKeyboard.ts
function useToolKeyboard(handlers: {
  onExecute?: () => void
  onCopy?: () => void
  onReset?: () => void
}): void
```

### 2.3 라이브러리 의존성

| 라이브러리 | 번들 크기 (gzipped) | 트리셰이킹 | 용도 |
|-----------|-------------------|-----------|------|
| js-yaml | ~15KB | 부분 | YAML 파싱/생성 |
| sql-formatter | ~25KB | 부분 | SQL 포매팅 |
| marked | ~12KB | 가능 | 마크다운 렌더링 |
| papaparse | ~7KB | 가능 | CSV 파싱 |
| cronstrue | ~8KB | 가능 | Cron 해석 |

> 합계: ~67KB (gzipped). 각 도구 페이지에서 dynamic import로 로드하여 초기 번들에 포함하지 않음.

### 2.4 dynamic import 전략

```typescript
// 각 도구 페이지에서 라이브러리를 동적으로 로드
const sqlFormat = await import('sql-formatter').then(m => m.format)
const yaml = await import('js-yaml')
const { parse: parseCsv } = await import('papaparse')
```

---

## 3. 리스크 분석

| 리스크 | 영향도 | 발생 확률 | 대응 방안 |
|--------|--------|----------|----------|
| 번들 크기 초과 | 높음 | 낮음 | dynamic import, 번들 분석 모니터링 |
| 한국어 슬러그 변환 정확도 | 중간 | 중간 | 초성 기반 간이 변환, 향후 라이브러리 교체 가능 |
| 이미지 팔레트 추출 성능 | 중간 | 중간 | Web Worker 사용, 이미지 리사이즈 후 분석 |
| 대형 CSV 파일 처리 | 중간 | 낮음 | 파일 크기 제한 (10MB), 가상 스크롤 적용 |
| 브라우저 호환성 (crypto API) | 낮음 | 낮음 | 폴리필 준비, 지원 범위 명시 |
| URL 상태 공유 시 길이 제한 | 중간 | 중간 | 긴 데이터는 단축 URL 미지원, 복사 경고 표시 |

---

## 4. 비포함 항목 (명시적 제외)

다음 항목은 이 SPEC의 범위에 포함되지 않으며, 향후 별도 SPEC으로 다룰 수 있다:

- **이미지 화질 개선 (Image Upscaler)**: 서버 사이드 AI 모델 필요
- **그림자 제거 (Shadow Remover)**: 서버 사이드 AI 모델 필요
- **이미지 모자이크**: Canvas API 기반이나 복잡도 높음
- **이미지 색상 변환 (Color Swap)**: Canvas API 기반이나 복잡도 높음
- **다국어 지원 (i18n)**: 현재 한국어 전용
- **PWA/오프라인 지원**: 향후 고려

---

## 5. 추적성 태그

- SPEC-TOOLS-002/spec.md: 요구사항 정의
- SPEC-TOOLS-002/plan.md: 구현 계획 (본 문서)
- SPEC-TOOLS-002/acceptance.md: 인수 기준
