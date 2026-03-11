# Project Structure: DG Web Tools

## 상태: 구현 완료 (Implementation Complete)

SPEC-TOOLS-001, SPEC-TOOLS-002 구현 완료. 31개 도구 및 플랫폼 기능 모두 구현됨.

## 실제 디렉토리 구조

```
dg_web_tools/
├── .moai/                              # MoAI 설정
│   ├── config/
│   │   ├── sections/
│   │   │   ├── llm.yaml
│   │   │   ├── quality.yaml           # TDD 모드 설정
│   │   │   ├── language.yaml          # 한국어 (ko)
│   │   │   └── user.yaml
│   │   └── ...
│   ├── project/
│   │   ├── product.md                 # 제품 기획 (31개 도구)
│   │   ├── tech.md                    # 기술 스택
│   │   ├── structure.md               # 프로젝트 구조
│   │   └── ...
│   └── specs/
│       ├── SPEC-TOOLS-001/            # 플랫폼 기본 기능
│       │   └── spec.md
│       └── SPEC-TOOLS-002/            # 확장 도구
│           └── spec.md
├── src/
│   ├── __tests__/                     # Vitest 테스트
│   │   ├── setup.ts
│   │   ├── tools-registry.test.ts
│   │   ├── auth.test.ts
│   │   ├── favorites.test.ts
│   │   ├── history.test.ts
│   │   ├── tools/                     # 도구별 테스트
│   │   │   ├── json-page.test.tsx
│   │   │   ├── hash.test.ts
│   │   │   ├── base-converter.test.ts
│   │   │   └── ... (20+ 도구 테스트)
│   │   └── hooks/                     # 훅 테스트
│   ├── app/                           # Next.js App Router
│   │   ├── layout.tsx
│   │   ├── page.tsx                   # 홈 페이지 (도구 그리드)
│   │   ├── error.tsx
│   │   ├── not-found.tsx
│   │   ├── globals.css
│   │   ├── api/
│   │   │   ├── auth/
│   │   │   │   └── [...nextauth]/     # NextAuth API 라우트
│   │   │   ├── history/
│   │   │   ├── favorites/
│   │   │   └── board/
│   │   ├── tools/
│   │   │   ├── page.tsx               # 도구 카테고리 페이지
│   │   │   ├── developer/             # 개발자 도구 (11가지)
│   │   │   │   ├── formatter/
│   │   │   │   ├── diff/
│   │   │   │   ├── hash/
│   │   │   │   ├── encoder/
│   │   │   │   ├── json/
│   │   │   │   ├── regex/
│   │   │   │   ├── jwt/
│   │   │   │   ├── sql-formatter/
│   │   │   │   ├── yaml-json/
│   │   │   │   ├── xml-formatter/
│   │   │   │   └── csv-viewer/
│   │   │   ├── text/                  # 텍스트 도구 (7가지)
│   │   │   │   ├── uuid-generator/
│   │   │   │   ├── password-generator/
│   │   │   │   ├── case-converter/
│   │   │   │   ├── slug-generator/
│   │   │   │   ├── markdown-editor/
│   │   │   │   ├── string-escape/
│   │   │   │   └── random-string/
│   │   │   ├── number/                # 숫자 도구 (3가지)
│   │   │   │   ├── base-converter/
│   │   │   │   ├── unix-timestamp/
│   │   │   │   └── byte-calculator/
│   │   │   ├── web/                   # 웹 도구 (4가지)
│   │   │   │   ├── http-status-codes/
│   │   │   │   ├── mime-types/
│   │   │   │   ├── meta-tag-generator/
│   │   │   │   └── url-parser/
│   │   │   ├── design/                # 디자인 도구 (3가지)
│   │   │   │   ├── css-gradient/
│   │   │   │   ├── contrast-checker/
│   │   │   │   └── color-palette/
│   │   │   ├── utility/               # 유틸리티 도구 (1가지)
│   │   │   │   └── lotto-generator/
│   │   │   └── developer/cron-parser/ # Cron 파서 (1가지)
│   │   ├── board/                     # 커뮤니티 게시판
│   │   │   ├── page.tsx               # 게시판 메인
│   │   │   ├── write/
│   │   │   └── [id]/
│   │   └── profile/                   # 사용자 프로필
│   │       ├── page.tsx
│   │       ├── history/
│   │       └── favorites/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── Navigation.tsx
│   │   ├── ui/                        # shadcn/ui 컴포넌트
│   │   │   ├── badge.tsx
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── input.tsx
│   │   │   ├── textarea.tsx
│   │   │   ├── tabs.tsx
│   │   │   ├── slider.tsx
│   │   │   ├── separator.tsx
│   │   │   ├── sheet.tsx
│   │   │   └── sonner.tsx
│   │   ├── tools/
│   │   │   ├── ToolLayout.tsx         # 도구 공통 레이아웃
│   │   │   └── FavoriteButton.tsx     # 즐겨찾기 버튼
│   │   └── board/
│   │       └── ... (게시판 컴포넌트)
│   ├── lib/
│   │   ├── db/
│   │   │   ├── schema.ts              # Drizzle 스키마
│   │   │   └── index.ts
│   │   ├── auth.ts                    # NextAuth.js v5 설정
│   │   ├── tools.ts                   # TOOLS_REGISTRY (31개 도구)
│   │   ├── actions/
│   │   │   └── ... (Server Actions)
│   │   └── tools/
│   │       ├── base-converter.ts
│   │       ├── byte-calculator.ts
│   │       ├── case-converter.ts
│   │       ├── contrast-checker.ts
│   │       ├── css-gradient.ts
│   │       ├── diff.ts
│   │       ├── encoder.ts
│   │       ├── formatter.ts
│   │       ├── hash.ts
│   │       ├── json-formatter.ts
│   │       ├── lotto-generator.ts
│   │       ├── markdown-editor.ts
│   │       ├── meta-tag-generator.ts
│   │       ├── password-generator.ts
│   │       ├── random-string.ts
│   │       ├── slug-generator.ts
│   │       ├── string-escape.ts
│   │       ├── unix-timestamp.ts
│   │       ├── url-parser.ts
│   │       └── ... (30+ 도구 함수)
│   ├── hooks/
│   │   └── useToolHistory.ts          # 도구 히스토리 훅
│   └── types/
│       ├── tools.ts                   # ToolCategory, Tool 타입
│       └── ...
├── drizzle/                           # Drizzle 마이그레이션 파일
├── public/                            # 정적 파일
├── .env.local                         # 환경 변수 (커밋 제외)
├── .claude/                           # Claude Code 설정
├── package.json
├── package-lock.json
├── pnpm-lock.yaml
├── next.config.ts
├── tailwind.config.ts
├── drizzle.config.ts
├── tsconfig.json
└── vitest.config.ts
```

## 데이터베이스 스키마 (계획)

### users
- id, email, name, image
- created_at, updated_at

### tool_history
- id, user_id, tool_slug, input_data(json), created_at

### favorites
- id, user_id, tool_slug, created_at

### posts (게시판)
- id, user_id, category, title, content
- created_at, updated_at, view_count

### comments
- id, post_id, user_id, content
- created_at, updated_at

## 도구 카탈로그 (31가지)

### 개발자 도구 (11가지)

| slug | 이름 | 상태 |
|------|------|------|
| formatter | 코드 포매터 | ✅ 완성 |
| diff | 코드 Diff 비교 | ✅ 완성 |
| hash | 해시 생성기 | ✅ 완성 |
| json | JSON 포매터 | ✅ 완성 |
| encoder | 인코더/디코더 | ✅ 완성 |
| regex | RegEx 테스터 | ✅ 완성 |
| jwt | JWT 디코더 | ✅ 완성 |
| sql-formatter | SQL 포매터 | ✅ 완성 |
| yaml-json | YAML/JSON 변환 | ✅ 완성 |
| xml-formatter | XML 포매터 | ✅ 완성 |
| csv-viewer | CSV 뷰어 | ✅ 완성 |

### 텍스트 도구 (7가지)

| slug | 이름 | 상태 |
|------|------|------|
| uuid-generator | UUID/ULID 생성기 | ✅ 완성 |
| password-generator | 비밀번호 생성기 | ✅ 완성 |
| case-converter | 케이스 변환기 | ✅ 완성 |
| slug-generator | 슬러그 생성기 | ✅ 완성 |
| markdown-editor | 마크다운 에디터 | ✅ 완성 |
| string-escape | 문자 이스케이프 | ✅ 완성 |
| random-string | 랜덤 문자열 생성기 | ✅ 완성 |

### 숫자 도구 (3가지)

| slug | 이름 | 상태 |
|------|------|------|
| base-converter | 진법 변환기 | ✅ 완성 |
| unix-timestamp | Unix 타임스탬프 변환 | ✅ 완성 |
| byte-calculator | 바이트 단위 계산기 | ✅ 완성 |

### 웹 도구 (4가지)

| slug | 이름 | 상태 |
|------|------|------|
| http-status-codes | HTTP 상태 코드 | ✅ 완성 |
| mime-types | MIME 타입 | ✅ 완성 |
| meta-tag-generator | META 태그 생성기 | ✅ 완성 |
| url-parser | URL 파서 | ✅ 완성 |

### 디자인 도구 (3가지)

| slug | 이름 | 상태 |
|------|------|------|
| css-gradient | CSS 그라디언트 생성기 | ✅ 완성 |
| contrast-checker | 색상 대비 검사기 | ✅ 완성 |
| color-palette | 이미지 색상 팔레트 추출 | ✅ 완성 |

### 유틸리티 도구 (2가지)

| slug | 이름 | 상태 |
|------|------|------|
| lotto-generator | 로또번호 생성기 | ✅ 완성 |
| cron-parser | Cron 표현식 파서 | ✅ 완성 |

### 플랫폼 기능

| 기능 | 상태 |
|-----|------|
| Google OAuth 로그인 | ✅ 완성 |
| 도구 히스토리 저장 | ✅ 완성 |
| 즐겨찾기 관리 | ✅ 완성 |
| 도구 검색/필터 | ✅ 완성 |
| URL 상태 공유 | ✅ 완성 |
| 로컬 저장소 추적 | ✅ 완성 |
| 커뮤니티 게시판 | ✅ 완성 |
| 다크모드 | ✅ 완성 |
