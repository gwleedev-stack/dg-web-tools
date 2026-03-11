---
id: SPEC-TOOLS-001
title: DG Web Tools Platform
version: 1.0.0
status: Planned
created: 2026-03-09
updated: 2026-03-09
author: note
priority: High
lifecycle: spec-anchored
tags: [platform, developer-tools, community, auth, database]
---

# SPEC-TOOLS-001: DG Web Tools Platform

## HISTORY

| 버전 | 날짜 | 작성자 | 변경 내용 |
|------|------|--------|-----------|
| 1.0.0 | 2026-03-09 | note | 초기 SPEC 작성 |

---

## 1. Environment (환경)

### 1.1 프로젝트 컨텍스트

- **유형**: 신규 프로젝트 (Greenfield)
- **원본 참고**: https://etool.kr (기능 마이그레이션 및 개선)
- **플랫폼**: 웹 애플리케이션 (반응형)
- **대상 사용자**: 웹 개발자 (주 타겟), 디자이너, 일반 IT 사용자

### 1.2 기술 스택

| 구분 | 기술 | 비고 |
|------|------|------|
| Framework | Next.js 16 (App Router) | React Server Components |
| Language | TypeScript 5.x (strict mode) | |
| Styling | Tailwind CSS v4 | |
| UI Library | shadcn/ui (Radix UI 기반) | 커스텀 테마 적용 |
| Auth | NextAuth.js v5 | Google OAuth |
| Database | NeonDB (Serverless PostgreSQL) | |
| ORM | Drizzle ORM | 타입 안전한 쿼리 |
| Deployment | Vercel (Edge Network) | |
| Testing | Vitest + Playwright | 단위 + E2E |
| Linting | ESLint + Prettier | |
| Validation | Zod 3.x | 스키마 검증 |

### 1.3 디자인 시스템

- **테마**: 화이트/라이트 그레이 기반, 깔끔하고 미니멀
- **금지 컬러**: 보라색 계열 (AI 느낌 배제)
- **허용 컬러**: 인디고/슬레이트 계열, 순수 흑백 + 포인트 컬러
- **폰트**: Geist (Vercel 폰트) 또는 시스템 폰트
- **참고 디자인**: Vercel, Linear 스타일
- **다크모드**: 지원

---

## 2. Assumptions (가정)

### 2.1 기술 가정

- [A-01] Next.js 16 안정 버전이 프로덕션 배포에 적합하다
- [A-02] NeonDB 무료 티어 (3GB 스토리지)가 초기 운영에 충분하다
- [A-03] Vercel 무료/Hobby 플랜이 초기 트래픽을 감당할 수 있다
- [A-04] Google OAuth만으로 초기 사용자 인증 요구를 충족할 수 있다
- [A-05] 모든 도구는 클라이언트 사이드에서 동작하여 서버 부하를 최소화한다

### 2.2 비즈니스 가정

- [A-06] 주요 사용자는 한국 웹 개발자이다
- [A-07] 도구 사용 시 민감 데이터는 서버로 전송하지 않는다 (로컬 처리)
- [A-08] 히스토리 저장은 도구 입력값의 메타데이터만 저장한다 (원본 데이터 제외 가능)
- [A-09] 무료 서비스로 시작하며, 광고/프리미엄 모델은 향후 검토한다

### 2.3 리스크 가정

- [A-10] 게시판 스팸 방지를 위해 Google 로그인 필수로 제한한다
- [A-11] 대용량 파일 처리(이미지 압축 등)는 브라우저 메모리 제약을 받는다

---

## 3. Requirements (요구사항)

### 3.1 시스템 초기화 (REQ-INIT)

**[REQ-INIT-001] 프로젝트 초기 설정** (Ubiquitous)
시스템은 **항상** Next.js 16 App Router 구조로 동작해야 한다.

**[REQ-INIT-002] TypeScript 엄격 모드** (Ubiquitous)
시스템은 **항상** TypeScript strict mode를 활성화한 상태로 빌드되어야 한다.

**[REQ-INIT-003] 반응형 레이아웃** (Ubiquitous)
시스템은 **항상** 모바일(320px)부터 데스크톱(1920px)까지 반응형으로 동작해야 한다.

### 3.2 디자인 시스템 (REQ-DESIGN)

**[REQ-DESIGN-001] 커스텀 테마 적용** (Ubiquitous)
시스템은 **항상** shadcn/ui 컴포넌트에 커스텀 테마(화이트/라이트 그레이 기반, 인디고/슬레이트 포인트)를 적용해야 한다.

**[REQ-DESIGN-002] 다크모드 전환** (Event-Driven)
**WHEN** 사용자가 다크모드 토글을 클릭하면 **THEN** 시스템은 라이트/다크 테마를 전환하고 사용자 환경설정을 로컬 스토리지에 저장한다.

**[REQ-DESIGN-003] 보라색 금지** (Unwanted)
시스템은 UI 어디에서도 보라색(purple) 계열 컬러를 사용**하지 않아야 한다**.

**[REQ-DESIGN-004] 도구 카드 UI** (Ubiquitous)
시스템은 **항상** 도구 목록을 그리드 기반 카드 레이아웃으로 표시해야 한다.

**[REQ-DESIGN-005] Geist 폰트 적용** (Ubiquitous)
시스템은 **항상** Geist 폰트를 기본 서체로 사용하고, 폴백으로 시스템 폰트를 적용해야 한다.

### 3.3 인증 (REQ-AUTH)

**[REQ-AUTH-001] Google OAuth 로그인** (Event-Driven)
**WHEN** 사용자가 "Google로 로그인" 버튼을 클릭하면 **THEN** NextAuth.js v5를 통해 Google OAuth 인증 플로우를 시작한다.

**[REQ-AUTH-002] 세션 관리** (State-Driven)
**IF** 사용자가 로그인 상태이면 **THEN** 시스템은 네비게이션에 사용자 아바타와 프로필 메뉴를 표시한다.

**[REQ-AUTH-003] 비로그인 도구 접근** (Ubiquitous)
시스템은 **항상** 로그인하지 않은 사용자도 모든 도구를 사용할 수 있어야 한다.

**[REQ-AUTH-004] 인증 보호 기능** (State-Driven)
**IF** 사용자가 미인증 상태에서 히스토리/즐겨찾기/게시판 글쓰기에 접근하면 **THEN** 로그인 페이지로 리다이렉트한다.

**[REQ-AUTH-005] 세션 만료 처리** (Event-Driven)
**WHEN** 세션이 만료되면 **THEN** 시스템은 자동으로 세션을 갱신하거나, 갱신 실패 시 로그아웃 처리한다.

### 3.4 데이터베이스 (REQ-DB)

**[REQ-DB-001] NeonDB 연결** (Ubiquitous)
시스템은 **항상** NeonDB Serverless PostgreSQL에 `@neondatabase/serverless` 드라이버로 연결해야 한다.

**[REQ-DB-002] Drizzle ORM 스키마** (Ubiquitous)
시스템은 **항상** Drizzle ORM으로 정의된 타입 안전한 스키마를 사용해야 한다.

**[REQ-DB-003] 사용자 테이블** (Ubiquitous)
시스템은 **항상** `users` 테이블에 id, email, name, image, created_at, updated_at 필드를 포함해야 한다.

**[REQ-DB-004] 도구 히스토리 테이블** (Ubiquitous)
시스템은 **항상** `tool_history` 테이블에 id, user_id, tool_slug, input_data(JSON), created_at 필드를 포함해야 한다.

**[REQ-DB-005] 즐겨찾기 테이블** (Ubiquitous)
시스템은 **항상** `favorites` 테이블에 id, user_id, tool_slug, created_at 필드를 포함해야 한다.

**[REQ-DB-006] 게시판 테이블** (Ubiquitous)
시스템은 **항상** `posts` 테이블에 id, user_id, category, title, content, created_at, updated_at, view_count 필드를 포함해야 한다.

**[REQ-DB-007] 댓글 테이블** (Ubiquitous)
시스템은 **항상** `comments` 테이블에 id, post_id, user_id, content, created_at, updated_at 필드를 포함해야 한다.

**[REQ-DB-008] 마이그레이션 관리** (Ubiquitous)
시스템은 **항상** Drizzle Kit으로 DB 마이그레이션을 관리해야 한다.

### 3.5 개발자 도구 (REQ-TOOL) - P1

**[REQ-TOOL-001] 코드 포매터** (Event-Driven)
**WHEN** 사용자가 코드를 입력하고 언어(HTML/CSS/JS/JSON)를 선택한 후 "Format" 버튼을 클릭하면 **THEN** 시스템은 입력된 코드를 해당 언어 규칙에 따라 정렬하여 출력한다.

**[REQ-TOOL-002] 코드 Diff 비교** (Event-Driven)
**WHEN** 사용자가 두 개의 코드를 입력하고 "Compare" 버튼을 클릭하면 **THEN** 시스템은 두 코드의 차이를 인라인 또는 사이드바이사이드로 시각화한다.

**[REQ-TOOL-003] 해시 생성기** (Event-Driven)
**WHEN** 사용자가 텍스트를 입력하고 해시 알고리즘(MD5, SHA-1, SHA-256, bcrypt)을 선택하면 **THEN** 시스템은 해당 알고리즘으로 해시 값을 생성하여 출력한다.

**[REQ-TOOL-004] JSON 포매터** (Event-Driven)
**WHEN** 사용자가 JSON 텍스트를 입력하면 **THEN** 시스템은 실시간으로 유효성을 검사하고, "Format" 버튼 클릭 시 정렬된 JSON을 출력한다.

**[REQ-TOOL-005] 인코더/디코더** (Event-Driven)
**WHEN** 사용자가 텍스트를 입력하고 인코딩 타입(Base64, URL encode/decode)을 선택하면 **THEN** 시스템은 실시간으로 인코딩/디코딩 결과를 출력한다.

**[REQ-TOOL-006] RegEx 테스터** (Event-Driven)
**WHEN** 사용자가 정규식 패턴과 테스트 문자열을 입력하면 **THEN** 시스템은 실시간으로 매칭 결과를 하이라이트하고, 캡처 그룹 정보를 표시한다.

**[REQ-TOOL-007] JWT 디코더** (Event-Driven)
**WHEN** 사용자가 JWT 토큰을 입력하면 **THEN** 시스템은 Header, Payload, Signature를 디코딩하여 각 섹션을 구분하여 표시하고, 만료 시간을 확인한다.

**[REQ-TOOL-008] 도구 입력 로컬 처리** (Ubiquitous)
시스템은 **항상** P1 개발자 도구의 입력 데이터를 클라이언트 사이드에서만 처리하고 서버로 전송**하지 않아야 한다**.

**[REQ-TOOL-009] 클립보드 복사** (Event-Driven)
**WHEN** 사용자가 도구 결과 영역의 "복사" 버튼을 클릭하면 **THEN** 시스템은 결과를 클립보드에 복사하고 성공 토스트 메시지를 표시한다.

**[REQ-TOOL-010] 도구 카테고리 네비게이션** (Ubiquitous)
시스템은 **항상** 도구를 developer, utility, design, converter 카테고리로 분류하여 네비게이션을 제공해야 한다.

### 3.6 사용자 히스토리/즐겨찾기 (REQ-HISTORY)

**[REQ-HISTORY-001] 히스토리 자동 저장** (Event-Driven, State-Driven)
**IF** 사용자가 로그인 상태이고 **WHEN** 도구를 사용하면 **THEN** 시스템은 사용 기록(tool_slug, 입력 메타데이터, 타임스탬프)을 DB에 저장한다.

**[REQ-HISTORY-002] 히스토리 목록 조회** (Event-Driven)
**WHEN** 로그인한 사용자가 프로필 > 히스토리 페이지에 접근하면 **THEN** 시스템은 최근 사용 기록을 날짜별로 그룹화하여 목록을 표시한다.

**[REQ-HISTORY-003] 즐겨찾기 등록/해제** (Event-Driven)
**WHEN** 로그인한 사용자가 도구의 "즐겨찾기" 버튼을 클릭하면 **THEN** 시스템은 해당 도구를 즐겨찾기에 추가하거나 해제한다 (토글).

**[REQ-HISTORY-004] 최근 사용 도구** (State-Driven)
**IF** 사용자가 로그인 상태이면 **THEN** 홈 페이지에 최근 사용한 도구 목록(최대 5개)을 표시한다.

### 3.7 커뮤니티 게시판 (REQ-BOARD)

**[REQ-BOARD-001] 게시판 카테고리** (Ubiquitous)
시스템은 **항상** 게시판을 "도구 제안", "Q&A", "자유게시판" 카테고리로 분류해야 한다.

**[REQ-BOARD-002] 글 작성** (Event-Driven, State-Driven)
**IF** 사용자가 로그인 상태이고 **WHEN** "글쓰기" 버튼을 클릭하면 **THEN** 시스템은 카테고리 선택, 제목, 본문을 입력할 수 있는 폼을 표시한다.

**[REQ-BOARD-003] 글 목록 조회** (Event-Driven)
**WHEN** 사용자가 게시판 페이지에 접근하면 **THEN** 시스템은 최신순으로 게시글 목록(제목, 작성자, 작성일, 조회수)을 페이지네이션과 함께 표시한다.

**[REQ-BOARD-004] 글 상세 조회** (Event-Driven)
**WHEN** 사용자가 게시글을 클릭하면 **THEN** 시스템은 글 내용과 댓글 목록을 표시하고 조회수를 1 증가시킨다.

**[REQ-BOARD-005] 댓글 작성** (Event-Driven, State-Driven)
**IF** 사용자가 로그인 상태이고 **WHEN** 댓글 입력 후 "등록" 버튼을 클릭하면 **THEN** 시스템은 해당 게시글에 댓글을 추가한다.

**[REQ-BOARD-006] 본인 글/댓글 수정/삭제** (State-Driven)
**IF** 현재 로그인한 사용자가 글/댓글 작성자이면 **THEN** 수정 및 삭제 버튼을 표시한다.

### 3.8 배포 (REQ-DEPLOY)

**[REQ-DEPLOY-001] Vercel 배포** (Ubiquitous)
시스템은 **항상** Vercel에 배포 가능한 구조를 유지해야 한다.

**[REQ-DEPLOY-002] 환경 변수 관리** (Ubiquitous)
시스템은 **항상** DATABASE_URL, AUTH_GOOGLE_ID, AUTH_GOOGLE_SECRET, AUTH_SECRET, NEXTAUTH_URL을 환경 변수로 관리해야 한다.

**[REQ-DEPLOY-003] Edge 미들웨어** (Event-Driven)
**WHEN** 보호된 라우트에 요청이 들어오면 **THEN** Edge 미들웨어가 세션 유효성을 검증한다.

### 3.9 성능 및 접근성 (REQ-PERF)

**[REQ-PERF-001] 초기 로딩 성능** (Ubiquitous)
시스템은 **항상** Lighthouse Performance 점수 90점 이상을 유지해야 한다.

**[REQ-PERF-002] 도구 응답 시간** (Ubiquitous)
시스템은 **항상** 클라이언트 사이드 도구의 처리 결과를 100ms 이내에 표시해야 한다 (일반적인 입력 기준).

**[REQ-PERF-003] SEO 최적화** (Ubiquitous)
시스템은 **항상** 각 도구 페이지에 적절한 메타데이터(title, description, og 태그)를 포함해야 한다.

**[REQ-PERF-004] 키보드 접근성** (Ubiquitous)
시스템은 **항상** 주요 인터랙션을 키보드로 수행할 수 있어야 한다.

### 3.10 보안 (REQ-SEC)

**[REQ-SEC-001] XSS 방지** (Ubiquitous)
시스템은 **항상** 사용자 입력을 적절히 이스케이프하여 XSS 공격을 방지해야 한다.

**[REQ-SEC-002] CSRF 보호** (Ubiquitous)
시스템은 **항상** Server Action 및 API Route에서 CSRF 토큰을 검증해야 한다.

**[REQ-SEC-003] 게시판 입력 검증** (Event-Driven)
**WHEN** 게시글 또는 댓글 작성 요청이 들어오면 **THEN** Zod 스키마로 입력을 검증하고, 부적합한 입력은 에러 메시지와 함께 거부한다.

**[REQ-SEC-004] Rate Limiting** (State-Driven)
**IF** 단일 IP에서 짧은 시간 내 과도한 요청이 발생하면 **THEN** 시스템은 429 상태 코드와 함께 요청을 제한한다.

---

## 4. Specifications (사양)

### 4.1 라우트 구조

```
/                           # 홈 (도구 카드 그리드)
/tools/developer/formatter  # 코드 포매터
/tools/developer/diff       # 코드 비교
/tools/developer/hash       # 해시 생성기
/tools/developer/json       # JSON 포매터
/tools/developer/encoder    # 인코더/디코더
/tools/developer/regex      # RegEx 테스터
/tools/developer/jwt        # JWT 디코더
/board                      # 게시판 메인
/board/[category]           # 카테고리별 목록
/board/[category]/[id]      # 글 상세
/board/write                # 글 작성
/profile                    # 사용자 프로필
/profile/history            # 히스토리
/profile/favorites          # 즐겨찾기
/api/auth/[...nextauth]     # NextAuth API
```

### 4.2 DB 스키마 (Drizzle ORM)

```typescript
// users
{
  id: uuid().primaryKey().defaultRandom(),
  email: varchar(255).notNull().unique(),
  name: varchar(100),
  image: text(),
  createdAt: timestamp().defaultNow(),
  updatedAt: timestamp().defaultNow()
}

// tool_history
{
  id: uuid().primaryKey().defaultRandom(),
  userId: uuid().references(() => users.id).notNull(),
  toolSlug: varchar(50).notNull(),
  inputData: jsonb(),
  createdAt: timestamp().defaultNow()
}

// favorites
{
  id: uuid().primaryKey().defaultRandom(),
  userId: uuid().references(() => users.id).notNull(),
  toolSlug: varchar(50).notNull(),
  createdAt: timestamp().defaultNow()
  // unique(userId, toolSlug)
}

// posts
{
  id: uuid().primaryKey().defaultRandom(),
  userId: uuid().references(() => users.id).notNull(),
  category: varchar(30).notNull(),
  title: varchar(200).notNull(),
  content: text().notNull(),
  viewCount: integer().default(0),
  createdAt: timestamp().defaultNow(),
  updatedAt: timestamp().defaultNow()
}

// comments
{
  id: uuid().primaryKey().defaultRandom(),
  postId: uuid().references(() => posts.id).notNull(),
  userId: uuid().references(() => users.id).notNull(),
  content: text().notNull(),
  createdAt: timestamp().defaultNow(),
  updatedAt: timestamp().defaultNow()
}
```

### 4.3 환경 변수

```env
DATABASE_URL=               # NeonDB 연결 문자열 (풀링)
AUTH_GOOGLE_ID=              # Google OAuth Client ID
AUTH_GOOGLE_SECRET=          # Google OAuth Client Secret
AUTH_SECRET=                 # NextAuth 암호화 키
NEXTAUTH_URL=               # 배포 URL (production)
```

---

## 5. Traceability (추적성)

| 요구사항 ID | plan.md 마일스톤 | acceptance.md 시나리오 |
|------------|-----------------|----------------------|
| REQ-INIT-* | Phase 1: Foundation | AC-INIT-* |
| REQ-DESIGN-* | Phase 1: Foundation | AC-DESIGN-* |
| REQ-AUTH-* | Phase 3: Auth + History | AC-AUTH-* |
| REQ-DB-* | Phase 1: Foundation | AC-DB-* |
| REQ-TOOL-* | Phase 2: Developer Tools | AC-TOOL-* |
| REQ-HISTORY-* | Phase 3: Auth + History | AC-HISTORY-* |
| REQ-BOARD-* | Phase 4: Board | AC-BOARD-* |
| REQ-DEPLOY-* | Phase 5: Deploy | AC-DEPLOY-* |
| REQ-PERF-* | Phase 5: Deploy | AC-PERF-* |
| REQ-SEC-* | Phase 3-5 (전구간) | AC-SEC-* |

---

## Implementation Notes (구현 완료)

### Phase 2-4 Implementation Status: ✅ COMPLETE

#### Phase 2: Developer Tools (7개 도구)
- 코드 포매터, Diff 비교, 해시 생성기, JSON 포매터
- 인코더/디코더, RegEx 테스터, JWT 디코더
- 모든 도구 클라이언트 사이드 처리 구현 완료
- 실시간 입력 처리 및 복사 기능 구현

#### Phase 3: Authentication & User Features
- **NextAuth.js v5 Google OAuth 통합**
  - Google 로그인/로그아웃 구현
  - 사용자 세션 관리 (Drizzle ORM 어댑터)
  - 보호된 라우트 미들웨어
- **도구 히스토리 저장**
  - tool_history 테이블 활용
  - 로그인한 사용자 자동 추적
  - 날짜별 그룹화 표시
- **즐겨찾기 관리**
  - favorites 테이블 활용
  - 토글 형식 추가/제거
  - 프로필 페이지에서 관리
- **비로그인 사용자 로컬 저장소**
  - localStorage에 최근 본 도구 10개 추적
  - 홈페이지에서 빠른 접근 제공

#### Phase 4: Community Board
- **게시판 CRUD**
  - posts, comments 테이블 활용
  - 카테고리별 분류 (도구 제안, Q&A, 자유게시판)
  - 페이지네이션 지원
- **글 작성/수정/삭제**
  - 로그인한 사용자만 접근 가능
  - 작성자만 수정/삭제 가능
  - Zod 스키마 입력 검증
- **댓글 시스템**
  - 게시글 하단 댓글 표시
  - 작성자 본인 댓글 수정/삭제
  - 실시간 댓글 추가
- **조회수 추적**
  - 게시글 조회 시 view_count 증가
  - 인기 게시글 파악 가능

### Infrastructure & Quality

#### 기술 스택 확정
- Next.js 16 (App Router, React 19)
- TypeScript strict mode
- Tailwind CSS v4 + shadcn/ui
- NeonDB (Serverless PostgreSQL)
- Drizzle ORM + NextAuth.js v5
- Vercel 배포

#### 테스트 & 품질
- Vitest + Playwright 테스트 스택 구성
- 646개 테스트 통과
- 42페이지 빌드 성공
- TypeScript strict 컴파일 검증
- 다크모드 지원 (next-themes)

#### UI/UX 구현
- shadcn/ui 기반 커스텀 테마 적용
- 화이트/라이트 그레이 + 인디고/슬레이트 포인트 컬러
- Geist 폰트 적용
- 반응형 디자인 (320px - 1920px)
- 접근성 고려 (키보드 네비게이션 지원)
