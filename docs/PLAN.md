# DG Web Tools - 프로젝트 플랜

> SPEC: SPEC-TOOLS-001
> 최종 업데이트: 2026-03-09

## 프로젝트 개요

etool.kr을 참고하여 개발자/디자이너를 위한 온라인 웹 도구 플랫폼을 신규 개발합니다.
깔끔하고 미니멀한 디자인(Vercel/Linear 스타일)으로 AI 느낌의 보라색 배제.

## 기술 스택

| 구분 | 기술 |
|------|------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript 5.x (strict) |
| Styling | Tailwind CSS v4 + shadcn/ui |
| Auth | NextAuth.js v5 + Google OAuth |
| Database | NeonDB (Serverless PostgreSQL) |
| ORM | Drizzle ORM |
| Deploy | Vercel |
| Testing | Vitest + Playwright |

## 구현 5단계 계획

### Phase 1: Foundation (기반 구축)
- Next.js 16 프로젝트 초기화 (create-next-app)
- TypeScript strict mode
- Tailwind CSS v4 + shadcn/ui 커스텀 테마
  - 화이트/라이트 그레이 기반, 보라색 완전 배제
  - 인디고/슬레이트 포인트 컬러
  - Geist 폰트
- NeonDB + Drizzle ORM 설정
- DB 스키마: users, tool_history, favorites, posts, comments
- 공통 레이아웃: Header, Footer, Sidebar
- 홈 페이지 (도구 카드 그리드)

### Phase 2: Developer Tools P1 (개발자 도구 7개)
모두 클라이언트 사이드 처리 (서버로 민감 데이터 전송 없음)

| 도구 | 경로 | 핵심 기술 |
|------|------|---------|
| 코드 포매터 | /tools/developer/formatter | Prettier (standalone) |
| 코드 비교 (Diff) | /tools/developer/diff | diff 라이브러리 |
| 해시 생성기 | /tools/developer/hash | Web Crypto API + bcryptjs |
| JSON 포매터 | /tools/developer/json | 네이티브 JSON |
| 인코더/디코더 | /tools/developer/encoder | 네이티브 API |
| RegEx 테스터 | /tools/developer/regex | 네이티브 RegExp |
| JWT 디코더 | /tools/developer/jwt | 네이티브 atob |

### Phase 3: Auth + History (인증 + 사용자 기능)
- NextAuth.js v5 + Google OAuth
- 세션 관리 (JWT 전략)
- 도구 사용 히스토리 자동 저장 (Server Action)
- 즐겨찾기 관리
- 홈 페이지 개인화 (최근 사용 5개, 즐겨찾기 섹션)
- 프로필 페이지 (/profile)

### Phase 4: Community Board (커뮤니티 게시판)
- 게시판 카테고리: 도구 제안, Q&A, 자유게시판
- 게시글 CRUD (로그인 필수)
- 댓글 시스템
- 페이지네이션
- XSS/CSRF 방지 + Rate Limiting

### Phase 5: Deploy + Polish (배포 + 품질)
- Vercel 배포 + 환경 변수 설정
- Lighthouse 90+ 달성
- SEO: sitemap.xml, robots.txt, Open Graph
- 보안 점검 (CSP 헤더, npm audit)
- 테스트: Vitest 단위 + Playwright E2E (커버리지 85%+)

## 디렉토리 구조 (계획)

```
src/
├── app/
│   ├── tools/
│   │   ├── developer/
│   │   │   ├── formatter/
│   │   │   ├── diff/
│   │   │   ├── hash/
│   │   │   ├── json/
│   │   │   ├── encoder/
│   │   │   ├── regex/
│   │   │   └── jwt/
│   │   ├── utility/
│   │   └── design/
│   ├── board/
│   │   ├── [category]/
│   │   └── [id]/
│   ├── profile/
│   │   ├── history/
│   │   └── favorites/
│   └── api/
├── components/
│   ├── ui/          # shadcn/ui
│   ├── layout/      # Header, Footer, Sidebar
│   ├── tools/       # 도구별 컴포넌트
│   └── board/       # 게시판 컴포넌트
└── lib/
    ├── db/          # Drizzle schema + queries
    ├── auth.ts      # NextAuth 설정
    └── utils.ts
```

## 환경 변수

```env
DATABASE_URL=           # NeonDB connection string
AUTH_GOOGLE_ID=         # Google OAuth Client ID
AUTH_GOOGLE_SECRET=     # Google OAuth Client Secret
AUTH_SECRET=            # NextAuth secret
NEXTAUTH_URL=           # 배포 URL
```

## 품질 기준 (TRUST 5)

- **Tested**: 테스트 커버리지 85%+
- **Readable**: TypeScript strict, ESLint 경고 0
- **Unified**: Prettier 포매팅, 일관된 스타일
- **Secured**: OWASP 준수, XSS/CSRF 방지
- **Trackable**: Lighthouse 90+, SEO 완전 적용

## 주요 리스크

| 리스크 | 대응 |
|--------|------|
| Prettier 브라우저 빌드 성능 | Web Worker 격리 처리 |
| 게시판 스팸 | Google 로그인 필수 + Rate Limiting |
| NeonDB 무료 티어 제한 | 히스토리 보관 기간 제한 |
| 번들 크기 증가 | 도구별 동적 임포트 |

## SPEC 파일 위치

- 상세 요구사항: `.moai/specs/SPEC-TOOLS-001/spec.md`
- 구현 계획: `.moai/specs/SPEC-TOOLS-001/plan.md`
- 인수 기준: `.moai/specs/SPEC-TOOLS-001/acceptance.md`
