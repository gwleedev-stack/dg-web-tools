---
spec_id: SPEC-TOOLS-001
title: DG Web Tools Platform - 구현 계획
version: 1.0.0
created: 2026-03-09
updated: 2026-03-09
author: note
---

# SPEC-TOOLS-001: 구현 계획

## 마일스톤 개요

| Phase | 목표 | 우선순위 | 관련 요구사항 |
|-------|------|---------|-------------|
| Phase 1 | Foundation (프로젝트 기반) | Primary | REQ-INIT, REQ-DESIGN, REQ-DB |
| Phase 2 | Developer Tools (P1 도구 7개) | Primary | REQ-TOOL |
| Phase 3 | Auth + History (인증 및 사용자 기능) | Secondary | REQ-AUTH, REQ-HISTORY |
| Phase 4 | Community Board (게시판) | Secondary | REQ-BOARD |
| Phase 5 | Deploy + Polish (배포 및 품질) | Final | REQ-DEPLOY, REQ-PERF, REQ-SEC |

---

## Phase 1: Foundation (Primary Goal)

### 목표
Next.js 16 프로젝트 초기화, 디자인 시스템 구축, DB 스키마 설정

### 작업 항목

#### 1.1 프로젝트 초기화
- Next.js 16 App Router 프로젝트 생성 (`create-next-app`)
- TypeScript strict mode 설정
- ESLint + Prettier 설정
- 디렉토리 구조 생성 (src/app, src/components, src/lib 등)

#### 1.2 디자인 시스템
- Tailwind CSS v4 설정
- shadcn/ui 초기화 및 커스텀 테마 구성
  - 기본 컬러 팔레트: 화이트/라이트 그레이 기반
  - 포인트 컬러: 인디고/슬레이트 계열
  - 보라색 계열 완전 배제
- Geist 폰트 적용
- 다크모드 설정 (next-themes)
- 공통 레이아웃 컴포넌트 (Header, Footer, Sidebar)
- 도구 카드 컴포넌트
- 반응형 그리드 레이아웃

#### 1.3 데이터베이스 설정
- NeonDB 프로젝트 생성
- Drizzle ORM 설정 (`drizzle-orm` + `@neondatabase/serverless`)
- DB 스키마 정의 (users, tool_history, favorites, posts, comments)
- Drizzle Kit 마이그레이션 설정 (`drizzle-kit`)
- DB 연결 유틸리티 (connection pooling)

#### 1.4 프로젝트 구조
- 홈 페이지 레이아웃 (도구 카드 그리드)
- 도구 카테고리 네비게이션
- 기본 SEO 메타데이터 설정
- 에러 페이지 (404, 500)

### 기술 결정

| 항목 | 선택 | 근거 |
|------|------|------|
| 패키지 매니저 | pnpm | 디스크 효율성, 속도 |
| 테마 관리 | next-themes | Next.js 공식 호환 |
| 아이콘 | Lucide React | shadcn/ui 기본 아이콘 |
| 상태 관리 | React Server Components + 최소 클라이언트 상태 | 서버 우선 아키텍처 |

### 산출물
- 동작하는 Next.js 16 프로젝트
- 커스텀 테마가 적용된 디자인 시스템
- DB 스키마 + 마이그레이션
- 홈 페이지 (도구 카드 그리드, 비어있는 상태)

---

## Phase 2: Developer Tools (Primary Goal)

### 목표
P1 개발자 도구 7개 구현 (모두 클라이언트 사이드)

### 작업 항목

#### 2.1 공통 도구 프레임워크
- 도구 페이지 레이아웃 템플릿
- 입력/출력 패널 컴포넌트
- 클립보드 복사 기능 (공통)
- 실시간 처리 debounce 유틸리티
- 도구 메타데이터 레지스트리 (slug, name, category, description)

#### 2.2 개별 도구 구현

**code-formatter (코드 포매터)**
- 언어 선택: HTML, CSS, JavaScript, JSON
- 라이브러리: Prettier (브라우저 빌드)
- 기능: 코드 정렬, 들여쓰기 설정

**code-diff (코드 비교)**
- 뷰 모드: 인라인, 사이드바이사이드
- 라이브러리: diff (npm) + 커스텀 렌더러
- 기능: 줄 단위 차이 시각화, 변경 통계

**hash-generator (해시 생성기)**
- 알고리즘: MD5, SHA-1, SHA-256, SHA-512
- bcrypt: 솔트 라운드 설정
- Web Crypto API 활용 (SHA 계열)

**json-formatter (JSON 포매터)**
- 실시간 유효성 검사
- 들여쓰기 설정 (2/4 spaces, tab)
- 트리 뷰 토글
- JSON 경로 표시
- 축소(minify) 기능

**encoder-decoder (인코더/디코더)**
- 타입: Base64, URL encode/decode, HTML entities
- 실시간 변환
- 양방향 (encode <-> decode)

**regex-tester (RegEx 테스터)**
- 실시간 매칭 하이라이트
- 캡처 그룹 표시
- 플래그 설정 (g, i, m, s)
- 일반적인 정규식 패턴 프리셋

**jwt-decoder (JWT 디코더)**
- Header / Payload / Signature 분리 표시
- JSON 포매팅
- 만료 시간 계산 (exp 클레임)
- 발급 시간 표시 (iat 클레임)

### 기술 접근

| 도구 | 핵심 기술 | 비고 |
|------|----------|------|
| code-formatter | Prettier (standalone) | 브라우저 빌드 사용 |
| code-diff | diff 라이브러리 | 커스텀 렌더링 |
| hash-generator | Web Crypto API + bcryptjs | 클라이언트 사이드 |
| json-formatter | 네이티브 JSON.parse/stringify | 트리 뷰는 커스텀 |
| encoder-decoder | 네이티브 API (btoa, encodeURI 등) | |
| regex-tester | 네이티브 RegExp | |
| jwt-decoder | 네이티브 atob + JSON.parse | |

### 산출물
- 7개 개발자 도구 페이지 (완전한 기능)
- 공통 도구 프레임워크
- 각 도구별 SEO 메타데이터

---

## Phase 3: Auth + History (Secondary Goal)

### 목표
Google OAuth 인증 및 사용자 기능(히스토리, 즐겨찾기) 구현

### 작업 항목

#### 3.1 인증 시스템
- NextAuth.js v5 설정
- Google OAuth Provider 연동
- Drizzle Adapter 설정 (NextAuth + Drizzle)
- 세션 관리 (JWT 전략)
- 인증 미들웨어 (Edge Runtime)
- 로그인/로그아웃 UI 컴포넌트

#### 3.2 사용자 프로필
- 프로필 페이지 (`/profile`)
- 사용자 정보 표시 (이름, 이메일, 아바타)
- 계정 설정 (최소)

#### 3.3 히스토리 기능
- 도구 사용 시 히스토리 자동 저장 (Server Action)
- 히스토리 목록 페이지 (`/profile/history`)
- 날짜별 그룹화 표시
- 히스토리에서 도구로 바로 이동

#### 3.4 즐겨찾기 기능
- 도구 즐겨찾기 토글 버튼
- 즐겨찾기 목록 페이지 (`/profile/favorites`)
- 홈 페이지에 즐겨찾기 도구 섹션

#### 3.5 최근 사용 도구
- 홈 페이지 "최근 사용" 섹션 (로그인 시)
- 최대 5개 표시

### 기술 접근

| 항목 | 기술 | 비고 |
|------|------|------|
| Auth | NextAuth.js v5 | App Router 호환 |
| Session | JWT 전략 | Serverless 환경 최적 |
| DB Adapter | @auth/drizzle-adapter | NextAuth + Drizzle 통합 |
| 히스토리 저장 | Server Action | 비동기 저장 (UI 블로킹 없음) |

### 산출물
- Google OAuth 로그인/로그아웃
- 프로필 페이지
- 히스토리 자동 저장 + 목록
- 즐겨찾기 관리
- 홈 페이지 개인화 (최근 사용, 즐겨찾기)

---

## Phase 4: Community Board (Secondary Goal)

### 목표
커뮤니티 게시판 구현 (CRUD + 댓글)

### 작업 항목

#### 4.1 게시판 기본 기능
- 게시글 목록 페이지 (`/board`, `/board/[category]`)
- 페이지네이션 (Server Component)
- 카테고리 필터 (도구 제안, Q&A, 자유게시판)
- 게시글 상세 페이지 (`/board/[category]/[id]`)
- 조회수 카운트

#### 4.2 글 작성/수정/삭제
- 글 작성 페이지 (`/board/write`)
- Zod 기반 입력 검증
- Server Action으로 CRUD 처리
- 본인 글만 수정/삭제 (권한 검증)

#### 4.3 댓글 시스템
- 댓글 목록 표시 (게시글 하단)
- 댓글 작성 (로그인 필수)
- 댓글 수정/삭제 (본인만)

#### 4.4 보안
- XSS 방지 (사용자 입력 이스케이프)
- CSRF 보호
- Rate Limiting (게시글/댓글 작성)

### 산출물
- 게시판 CRUD 전체 기능
- 댓글 시스템
- 카테고리 분류
- 페이지네이션
- 기본 보안 적용

---

## Phase 5: Deploy + Polish (Final Goal)

### 목표
프로덕션 배포, 성능 최적화, 보안 점검

### 작업 항목

#### 5.1 Vercel 배포
- Vercel 프로젝트 설정
- 환경 변수 설정
- 빌드 최적화
- 커스텀 도메인 연결 (선택)

#### 5.2 성능 최적화
- Lighthouse 점수 최적화 (목표: 90+)
- 이미지 최적화 (next/image)
- 코드 스플리팅 최적화
- 번들 크기 분석 및 최적화

#### 5.3 SEO 최적화
- 각 페이지 메타데이터 완성
- sitemap.xml 생성
- robots.txt 설정
- Open Graph 태그

#### 5.4 보안 점검
- 전체 보안 리뷰
- Content Security Policy 헤더
- 환경 변수 검증
- 의존성 취약점 점검

#### 5.5 테스트
- Vitest 단위 테스트 (주요 도구 로직)
- Playwright E2E 테스트 (핵심 플로우)
- 테스트 커버리지 목표: 85%+

### 산출물
- 프로덕션 배포 완료
- Lighthouse 90+ 달성
- SEO 완전 적용
- 보안 점검 완료
- 테스트 스위트

---

## 리스크 분석

| 리스크 | 영향도 | 발생 가능성 | 대응 방안 |
|--------|--------|------------|----------|
| Next.js 16 안정성 이슈 | 높음 | 낮음 | Next.js 15로 폴백 가능 |
| NeonDB 무료 티어 제한 | 중간 | 중간 | 히스토리 보관 기간 제한, 오래된 데이터 자동 삭제 |
| Prettier 브라우저 빌드 성능 | 중간 | 낮음 | Web Worker로 격리 처리 |
| 게시판 스팸 | 중간 | 높음 | Google 로그인 필수 + Rate Limiting |
| 번들 크기 증가 | 중간 | 중간 | 동적 임포트, 도구별 코드 스플리팅 |
| bcrypt 클라이언트 처리 속도 | 낮음 | 중간 | Web Worker 사용 또는 낮은 솔트 라운드 안내 |

---

## 기술 의존성

### 핵심 패키지 (예상)

```
next@^16.0.0
react@^19.0.0
react-dom@^19.0.0
typescript@^5.x
tailwindcss@^4.0.0
next-auth@^5.0.0
drizzle-orm@latest
@neondatabase/serverless@latest
drizzle-kit@latest
@auth/drizzle-adapter@latest
zod@^3.23.0
next-themes@latest
lucide-react@latest
```

### 도구별 의존성

```
prettier@latest           # code-formatter (standalone)
diff@latest               # code-diff
bcryptjs@latest           # hash-generator (bcrypt)
```

### 개발 의존성

```
vitest@latest
@testing-library/react@latest
playwright@latest
eslint@latest
prettier@latest
@types/node@latest
@types/react@latest
```

---

## 전문가 상담 권장사항

이 SPEC은 다음 도메인 전문가 상담을 권장합니다:

- **expert-frontend**: UI/UX 컴포넌트 설계, shadcn/ui 커스텀 테마, 반응형 레이아웃
- **expert-backend**: NextAuth.js v5 설정, Server Action 패턴, DB 쿼리 최적화
- **expert-security**: XSS/CSRF 방지, Rate Limiting, 게시판 보안
