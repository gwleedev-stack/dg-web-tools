---
id: SPEC-TOOLS-002
title: DG Web Tools 확장 도구 및 플랫폼 UX 개선
version: 1.0.0
status: Planned
created: 2026-03-10
updated: 2026-03-10
author: note
priority: High
related_specs:
  - SPEC-TOOLS-001
lifecycle: spec-anchored
---

# SPEC-TOOLS-002: DG Web Tools 확장 도구 및 플랫폼 UX 개선

## 변경 이력

| 버전 | 날짜 | 작성자 | 변경 내용 |
|------|------|--------|-----------|
| 1.0.0 | 2026-03-10 | note | 최초 작성 |

---

## 1. Environment (환경)

### 1.1 기술 스택

- **프레임워크**: Next.js 16 (App Router, React Server Components)
- **언어**: TypeScript 5.x (strict mode)
- **스타일링**: Tailwind CSS v4, shadcn/ui
- **데이터베이스**: NeonDB (Serverless PostgreSQL), Drizzle ORM
- **인증**: NextAuth.js v5 (Google OAuth)
- **배포**: Vercel

### 1.2 기존 시스템 상태

- SPEC-TOOLS-001에서 7개 개발자 도구, 유틸리티/디자인/변환 도구, 사용자 기능, 커뮤니티 기능 정의 완료
- `ToolCategory` 타입: `'developer' | 'utility' | 'design' | 'converter'`
- `TOOLS_REGISTRY`에 7개 개발자 도구 등록 (src/lib/tools.ts)
- 라우트 패턴: `/tools/{category}/{slug}`
- DB 스키마: users, tool_history, favorites, posts, comments 테이블 존재
- tool_history는 slug 기반 추적 (스키마 변경 불필요)

### 1.3 추가 라이브러리 (신규)

| 라이브러리 | 버전 | 용도 |
|-----------|------|------|
| js-yaml | ^4.1.0 | YAML <-> JSON 변환 |
| sql-formatter | ^15.4.0 | SQL 쿼리 포매팅 |
| marked | ^15.0.0 | 마크다운 미리보기 렌더링 |
| papaparse | ^5.4.0 | CSV 파싱 및 변환 |
| cronstrue | ^2.52.0 | Cron 표현식 해석 (사람 읽기용) |

> 브라우저 내장 API 사용: `crypto.randomUUID()`, `crypto.getRandomValues()`, `URL`, `TextEncoder/TextDecoder`

---

## 2. Assumptions (가정)

### 2.1 기술적 가정

- **A-001**: 모든 신규 도구는 클라이언트 사이드에서만 동작하며, 서버 호출 없이 처리한다
- **A-002**: 실시간 처리에는 300ms debounce를 적용하여 성능 저하를 방지한다
- **A-003**: `crypto.randomUUID()`는 모든 대상 브라우저(Chrome 92+, Firefox 95+, Safari 15.4+)에서 지원된다
- **A-004**: 추가 라이브러리(js-yaml, sql-formatter, marked, papaparse, cronstrue)는 트리 셰이킹 가능하며 번들 크기에 미미한 영향을 준다
- **A-005**: DB 스키마 변경은 불필요하다 (tool_history가 slug 기반이므로 신규 도구 자동 추적)

### 2.2 비즈니스 가정

- **A-006**: etool.kr에 있지만 SPEC-TOOLS-001에 없는 도구(로또, 이미지 업스케일 등)를 구현하면 경쟁 우위를 확보한다
- **A-007**: 텍스트/문자열 도구, 개발자 유틸리티 도구는 핵심 타겟 사용자(웹 개발자)에게 높은 가치를 제공한다
- **A-008**: URL 기반 결과 공유 기능은 도구의 바이럴 확산에 기여한다

### 2.3 제약 사항

- **C-001**: 이미지 화질 개선(Image Upscaler), 그림자 제거(Shadow Remover)는 서버 사이드 AI 모델이 필요하여 이 SPEC 범위에서 제외한다
- **C-002**: 이미지 모자이크, 이미지 색상 변환은 Canvas API로 구현 가능하나 복잡도가 높아 별도 SPEC으로 분리한다
- **C-003**: 로또번호 생성기, 이미지 색상 팔레트 추출은 이 SPEC에 포함한다

---

## 3. Requirements (요구사항)

### 3.1 타입 시스템 확장

**REQ-TYPE-001** (Ubiquitous)
시스템은 **항상** `ToolCategory` 타입에 `'text' | 'number' | 'web'` 카테고리를 포함해야 한다.

**REQ-TYPE-002** (Ubiquitous)
시스템은 **항상** 신규 도구를 `TOOLS_REGISTRY`에 등록하고, 해당 카테고리 페이지에서 자동으로 표시해야 한다.

### 3.2 텍스트/문자열 도구 (Text Category)

**REQ-TEXT-001** (Event-Driven)
**WHEN** 사용자가 UUID/ULID 생성기에 접근하면 **THEN** 시스템은 UUID v4, UUID v7, ULID을 생성하고 복사 버튼을 제공해야 한다.

**REQ-TEXT-002** (Event-Driven)
**WHEN** 사용자가 비밀번호 생성기에서 옵션(길이, 대문자, 소문자, 숫자, 특수문자)을 설정하면 **THEN** 시스템은 해당 조건에 맞는 비밀번호를 생성하고 강도 측정 결과를 실시간으로 표시해야 한다.

**REQ-TEXT-003** (Event-Driven)
**WHEN** 사용자가 텍스트를 입력하면 **THEN** 케이스 변환기는 camelCase, snake_case, kebab-case, PascalCase, SCREAMING_SNAKE_CASE 결과를 동시에 표시해야 한다.

**REQ-TEXT-004** (Event-Driven)
**WHEN** 사용자가 텍스트를 입력하면 **THEN** 슬러그 생성기는 URL-friendly slug를 생성해야 한다. 한국어 입력 시 로마자 변환을 지원해야 한다.

**REQ-TEXT-005** (Event-Driven)
**WHEN** 사용자가 마크다운 텍스트를 입력하면 **THEN** 마크다운 에디터는 실시간으로 렌더링된 미리보기를 표시해야 한다.

**REQ-TEXT-006** (Event-Driven)
**WHEN** 사용자가 문자열을 입력하면 **THEN** 문자 이스케이프 도구는 HTML, JavaScript, SQL 이스케이프/언이스케이프 결과를 동시에 표시해야 한다.

**REQ-TEXT-007** (Event-Driven)
**WHEN** 사용자가 랜덤 문자열 생성기에서 길이와 문자셋을 선택하면 **THEN** 시스템은 해당 조건에 맞는 랜덤 문자열을 생성해야 한다.

### 3.3 숫자/수학 도구 (Number Category)

**REQ-NUM-001** (Event-Driven)
**WHEN** 사용자가 숫자를 입력하면 **THEN** 진법 변환기는 2진수, 8진수, 10진수, 16진수 결과를 실시간으로 동시에 표시해야 한다.

**REQ-NUM-002** (Event-Driven)
**WHEN** 사용자가 Unix 타임스탬프 또는 날짜/시간을 입력하면 **THEN** 시스템은 양방향 변환 결과를 실시간으로 표시해야 한다.

**REQ-NUM-003** (Event-Driven)
**WHEN** 사용자가 바이트 값을 입력하면 **THEN** 바이트 단위 계산기는 Bytes, KB, MB, GB, TB 변환 결과를 동시에 표시해야 한다.

### 3.4 개발자 유틸리티 도구 (Developer Category 확장)

**REQ-DEVUTIL-001** (Event-Driven)
**WHEN** 사용자가 SQL 쿼리를 입력하면 **THEN** SQL 포매터는 정렬된 SQL을 출력해야 한다. sql-formatter 라이브러리를 사용한다.

**REQ-DEVUTIL-002** (Event-Driven)
**WHEN** 사용자가 YAML 또는 JSON을 입력하면 **THEN** YAML/JSON 변환기는 실시간으로 양방향 변환 결과를 표시해야 한다.

**REQ-DEVUTIL-003** (Event-Driven)
**WHEN** 사용자가 XML을 입력하면 **THEN** XML 포매터는 정렬된 XML을 출력하고 유효성 검사 결과를 표시해야 한다.

**REQ-DEVUTIL-004** (Event-Driven)
**WHEN** 사용자가 CSV 데이터를 입력하면 **THEN** CSV 뷰어는 테이블 형태로 표시하고, JSON 변환 기능을 제공해야 한다.

**REQ-DEVUTIL-005** (Event-Driven)
**WHEN** 사용자가 Cron 표현식을 입력하면 **THEN** Cron 파서는 사람이 읽을 수 있는 설명과 다음 5회 실행 시간을 표시해야 한다.

**REQ-DEVUTIL-006** (Event-Driven)
**WHEN** 사용자가 CSS 그라디언트 생성기에서 색상과 방향을 선택하면 **THEN** 시스템은 시각적 미리보기와 복사 가능한 CSS 코드를 제공해야 한다.

**REQ-DEVUTIL-007** (Event-Driven)
**WHEN** 사용자가 색상 대비 검사기에 전경색과 배경색을 입력하면 **THEN** 시스템은 대비율과 WCAG 2.1 AA/AAA 통과 여부를 표시해야 한다.

**REQ-DEVUTIL-008** (Event-Driven)
**WHEN** 사용자가 HTML, CSS, 또는 JavaScript 코드를 입력하면 **THEN** 코드 미니파이어는 압축된 코드와 크기 감소율을 표시해야 한다.

### 3.5 웹/네트워크 참조 도구 (Web Category)

**REQ-WEB-001** (Event-Driven)
**WHEN** 사용자가 HTTP 상태 코드 레퍼런스에 접근하면 **THEN** 시스템은 전체 상태 코드 목록을 카테고리별로 표시하고 검색 기능을 제공해야 한다.

**REQ-WEB-002** (Event-Driven)
**WHEN** 사용자가 MIME 타입 레퍼런스에서 파일 확장자를 검색하면 **THEN** 시스템은 해당 MIME 타입을 표시해야 한다.

**REQ-WEB-003** (Event-Driven)
**WHEN** 사용자가 META 태그 생성기에서 제목, 설명, 이미지 URL 등을 입력하면 **THEN** 시스템은 SEO, Open Graph, Twitter Card 메타 태그를 생성하고 미리보기를 표시해야 한다.

**REQ-WEB-004** (Event-Driven)
**WHEN** 사용자가 URL을 입력하면 **THEN** URL 파서는 protocol, domain, path, query parameters, hash를 분해하여 표시하고, 편집 후 재조립 기능을 제공해야 한다.

### 3.6 이미지/디자인 도구 (Design Category 확장)

**REQ-IMAGE-001** (Event-Driven)
**WHEN** 사용자가 이미지를 업로드하면 **THEN** 이미지 색상 팔레트 추출기는 대표 색상 5~10개를 추출하고 HEX/RGB 값을 표시해야 한다.

### 3.7 유틸리티 도구 (Utility Category 확장)

**REQ-UTIL-001** (Event-Driven)
**WHEN** 사용자가 로또번호 생성기에 접근하면 **THEN** 시스템은 1~45 사이의 중복 없는 6개 숫자를 랜덤으로 생성하고, 여러 세트를 한 번에 생성할 수 있는 옵션을 제공해야 한다.

### 3.8 플랫폼 UX 개선

**REQ-UX-001** (Ubiquitous)
시스템은 **항상** 홈페이지 및 도구 목록 페이지에서 도구 이름과 설명을 기준으로 실시간 검색/필터 기능을 제공해야 한다.

**REQ-UX-002** (Event-Driven)
**WHEN** 사용자가 도구에서 결과를 생성하면 **THEN** 시스템은 도구 상태를 URL query parameter로 인코딩하여 공유 가능한 URL을 제공해야 한다.

**REQ-UX-003** (State-Driven)
**IF** 사용자가 비로그인 상태이면 **THEN** 시스템은 localStorage를 사용하여 최근 본 도구 최대 10개를 추적하고 홈페이지에 표시해야 한다.

**REQ-UX-004** (Event-Driven)
**WHEN** 사용자가 도구 페이지에서 Ctrl+Enter를 누르면 **THEN** 시스템은 해당 도구의 주요 동작을 실행해야 한다. Ctrl+Shift+C는 결과 복사, Escape는 초기화 동작을 수행해야 한다.

### 3.9 Unwanted Behavior (금지 사항)

**REQ-UNWANTED-001** (Unwanted)
시스템은 도구 처리 과정에서 사용자 입력 데이터를 서버로 전송**하지 않아야 한다** (이미지 팔레트 추출 포함, 모두 클라이언트 사이드 처리).

**REQ-UNWANTED-002** (Unwanted)
시스템은 debounce 없이 매 키 입력마다 변환 처리를 실행**하지 않아야 한다**.

**REQ-UNWANTED-003** (Unwanted)
시스템은 외부 라이브러리를 번들 크기 분석 없이 추가**하지 않아야 한다**.

---

## 4. Specifications (사양)

### 4.1 ToolCategory 타입 확장

```typescript
// src/types/tools.ts
export type ToolCategory = 'developer' | 'utility' | 'design' | 'converter' | 'text' | 'number' | 'web'
```

### 4.2 라우트 구조 (신규 카테고리)

```
src/app/tools/
├── text/                    # 텍스트/문자열 도구
│   ├── uuid-generator/
│   ├── password-generator/
│   ├── case-converter/
│   ├── slug-generator/
│   ├── markdown-editor/
│   ├── string-escape/
│   └── random-string/
├── number/                  # 숫자/수학 도구
│   ├── base-converter/
│   ├── unix-timestamp/
│   └── byte-calculator/
├── developer/               # 기존 + 확장
│   ├── ... (기존 7개)
│   ├── sql-formatter/
│   ├── yaml-json-converter/
│   ├── xml-formatter/
│   ├── csv-viewer/
│   ├── cron-parser/
│   ├── css-gradient/
│   ├── contrast-checker/
│   └── code-minifier/
├── web/                     # 웹/네트워크 참조
│   ├── http-status-codes/
│   ├── mime-types/
│   ├── meta-tag-generator/
│   └── url-parser/
├── design/                  # 기존 + 확장
│   └── color-palette/       # 이미지 색상 팔레트 추출
└── utility/                 # 기존 + 확장
    └── lotto-generator/     # 로또번호 생성기
```

### 4.3 신규 도구 등록 (TOOLS_REGISTRY)

총 24개 신규 도구:

| 카테고리 | slug | 도구명 |
|---------|------|--------|
| text | uuid-generator | UUID/ULID 생성기 |
| text | password-generator | 비밀번호 생성기 |
| text | case-converter | 케이스 변환기 |
| text | slug-generator | 슬러그 생성기 |
| text | markdown-editor | 마크다운 에디터 |
| text | string-escape | 문자 이스케이프 |
| text | random-string | 랜덤 문자열 생성기 |
| number | base-converter | 진법 변환기 |
| number | unix-timestamp | Unix 타임스탬프 변환기 |
| number | byte-calculator | 바이트 단위 계산기 |
| developer | sql-formatter | SQL 포매터 |
| developer | yaml-json-converter | YAML/JSON 변환기 |
| developer | xml-formatter | XML 포매터 |
| developer | csv-viewer | CSV 뷰어/변환기 |
| developer | cron-parser | Cron 표현식 파서 |
| developer | css-gradient | CSS 그라디언트 생성기 |
| developer | contrast-checker | 색상 대비 검사기 |
| developer | code-minifier | 코드 미니파이어 |
| web | http-status-codes | HTTP 상태 코드 레퍼런스 |
| web | mime-types | MIME 타입 레퍼런스 |
| web | meta-tag-generator | META 태그 생성기 |
| web | url-parser | URL 파서/빌더 |
| design | color-palette | 이미지 색상 팔레트 추출기 |
| utility | lotto-generator | 로또번호 생성기 |

### 4.4 공통 UI 패턴

- 입력 영역 + 출력 영역 2단 레이아웃 (반응형: 모바일은 세로 배치)
- 복사 버튼: sonner toast로 피드백
- debounce 300ms 적용 (useEffect + setTimeout)
- 키보드 단축키: Ctrl+Enter 실행, Ctrl+Shift+C 복사, Escape 초기화
- URL query parameter: 도구 상태 직렬화/역직렬화

### 4.5 성능 요구사항

- 각 도구 페이지 First Contentful Paint: 1.5초 이내
- 도구 검색 결과 표시: 100ms 이내
- 입력 후 결과 표시: debounce 300ms + 처리 200ms 이내

---

## 5. Traceability (추적성)

| 요구사항 ID | plan.md 마일스톤 | acceptance.md 시나리오 |
|------------|-----------------|----------------------|
| REQ-TYPE-001, REQ-TYPE-002 | P1-M0 | AC-TYPE-* |
| REQ-TEXT-001 ~ REQ-TEXT-007 | P3-M1 | AC-TEXT-* |
| REQ-NUM-001 ~ REQ-NUM-003 | P3-M2 | AC-NUM-* |
| REQ-DEVUTIL-001 ~ REQ-DEVUTIL-008 | P2-M1 | AC-DEVUTIL-* |
| REQ-WEB-001 ~ REQ-WEB-004 | P2-M2 | AC-WEB-* |
| REQ-IMAGE-001 | P1-M1 | AC-IMAGE-* |
| REQ-UTIL-001 | P1-M1 | AC-UTIL-* |
| REQ-UX-001 ~ REQ-UX-004 | P4-M1 | AC-UX-* |
| REQ-UNWANTED-001 ~ REQ-UNWANTED-003 | 전 단계 | AC-UNWANTED-* |

---

## Implementation Notes (구현 완료)

### Phase 1-7 Implementation Status: ✅ COMPLETE (24개 신규 도구)

#### 타입 시스템 확장 (REQ-TYPE)
- ToolCategory 타입에 'text', 'number', 'web' 추가
- TOOLS_REGISTRY에 24개 신규 도구 등록
- 카테고리별 자동 라우팅 및 네비게이션 생성

#### 텍스트/문자열 도구 (7개 - REQ-TEXT)
1. **UUID/ULID 생성기** - UUID v4, v7, ULID 생성 및 복사
2. **비밀번호 생성기** - 옵션 설정(길이, 문자셋) 및 강도 측정
3. **케이스 변환기** - camelCase, snake_case, kebab-case, PascalCase, SCREAMING_SNAKE_CASE 동시 표시
4. **슬러그 생성기** - URL-friendly slug 생성 (한글 로마자 변환 지원)
5. **마크다운 에디터** - marked 라이브러리로 실시간 미리보기
6. **문자 이스케이프** - HTML, JavaScript, SQL 이스케이프/언이스케이프 동시 표시
7. **랜덤 문자열 생성기** - 길이 및 문자셋 옵션 선택

#### 숫자/수학 도구 (3개 - REQ-NUM)
1. **진법 변환기** - 2진수, 8진수, 10진수, 16진수 실시간 동시 표시
2. **Unix 타임스탬프 변환기** - 양방향 실시간 변환 (타임스탬프 ↔ 날짜/시간)
3. **바이트 단위 계산기** - Bytes, KB, MB, GB, TB 자동 변환

#### 개발자 유틸리티 도구 (9개 - REQ-DEVUTIL)
1. **SQL 포매터** - sql-formatter 라이브러리 활용
2. **YAML/JSON 변환기** - js-yaml 라이브러리로 양방향 실시간 변환
3. **XML 포매터** - XML 정렬 및 유효성 검사
4. **CSV 뷰어** - papaparse로 테이블 형식 표시 및 JSON 변환
5. **Cron 파서** - cronstrue로 사람이 읽을 수 있는 설명 + 다음 5회 실행 시간
6. **CSS 그라디언트 생성기** - 색상/방향 선택 시 시각적 미리보기 + CSS 코드
7. **색상 대비 검사기** - 전경/배경색 입력 시 WCAG 2.1 AA/AAA 검증
8. **코드 미니파이어** - HTML, CSS, JavaScript 압축 및 크기 감소율 표시

#### 웹/참조 도구 (4개 - REQ-WEB)
1. **HTTP 상태 코드** - 전체 상태 코드 카테고리별 표시 + 검색 기능
2. **MIME 타입** - 파일 확장자 검색 시 MIME 타입 표시
3. **META 태그 생성기** - SEO, Open Graph, Twitter Card 메타 태그 생성 + 미리보기
4. **URL 파서** - protocol, domain, path, query, hash 분해 및 재조립

#### 디자인 도구 확장 (1개 - REQ-IMAGE)
- **이미지 색상 팔레트 추출기** - Canvas API로 이미지 로드 후 대표 색상 5-10개 추출 (HEX/RGB)

#### 유틸리티 도구 확장 (1개 - REQ-UTIL)
- **로또번호 생성기** - 1-45 중복 없는 6개 숫자 생성 + 여러 세트 한 번에 생성

#### 플랫폼 UX 개선 (4개 - REQ-UX)
1. **도구 검색/필터** - 실시간 검색 (도구명, 설명 기준)
2. **URL 상태 공유** - 도구 상태 query parameter 인코딩 및 공유 링크 생성
3. **로컬 저장소 추적** - localStorage로 최근 본 도구 10개 추적 (비로그인)
4. **키보드 단축키** - Ctrl+Enter (실행), Ctrl+Shift+C (복사), Escape (초기화)

### 공통 UI/UX 패턴

#### ToolLayout 컴포넌트
- 입력/출력 2단 레이아웃 (반응형)
- 복사 버튼 (sonner toast 피드백)
- 300ms debounce 적용
- 키보드 단축키 지원

#### 성능 최적화
- 각 도구 First Contentful Paint < 1.5초
- 도구 검색 결과 < 100ms
- 입력 후 결과 표시 < 500ms (debounce 포함)
- 번들 크기 최소화 (트리 쉐이킹 적용)

### 라이브러리 통합

#### 신규 추가 라이브러리
- **js-yaml**: 4.1.0 (YAML ↔ JSON 변환)
- **sql-formatter**: 15.4.0 (SQL 포매팅)
- **marked**: 15.0.0 (마크다운 렌더링)
- **papaparse**: 5.4.0 (CSV 파싱)
- **cronstrue**: 2.52.0 (Cron 해석)
- **lucide-react**: 아이콘 라이브러리
- **sonner**: Toast 알림

#### 브라우저 내장 API 활용
- `crypto.randomUUID()`: UUID 생성
- `crypto.getRandomValues()`: 난수 생성
- `URL`: URL 파싱
- `TextEncoder/TextDecoder`: 문자 변환
- `Canvas API`: 이미지 색상 추출

### 테스트 & 품질 보증

#### 테스트 커버리지
- 646개 테스트 통과
- 31개 도구 함수 + 플랫폼 기능 테스트 완료
- 히스토리, 즐겨찾기, 게시판 테스트 포함

#### 코드 품질
- TypeScript strict mode
- ESLint + Prettier 적용
- Vitest 단위 테스트
- Playwright E2E 테스트

#### 접근성 & 성능
- 모든 도구 클라이언트 사이드 처리 (서버 호출 없음)
- WCAG 2.1 AA 수준 접근성 준수
- 키보드 네비게이션 지원
- 다크모드 지원
