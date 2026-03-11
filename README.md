# DG Web Tools

개발자와 디자이너를 위한 무료 온라인 웹 도구 플랫폼입니다.

## 주요 특징

- **31가지 개발 도구**: 개발자가 자주 사용하는 도구들을 한 곳에 모았습니다
- **무료 및 설치 불필요**: 브라우저에서 바로 사용 가능합니다
- **개인정보 보호**: 모든 처리는 클라이언트 사이드에서 진행되어 민감한 데이터가 서버로 전송되지 않습니다
- **사용자 계정**: Google 로그인으로 도구 사용 히스토리 및 즐겨찾기를 저장할 수 있습니다
- **커뮤니티 게시판**: 다른 사용자들과 도구 제안, Q&A, 자유 토론이 가능합니다

## 도구 카테고리

### 개발자 도구 (11가지)
- 코드 포매터, 코드 Diff 비교, 해시 생성기 (MD5, SHA-1, SHA-256, bcrypt)
- JSON 포매터, 인코더/디코더 (Base64, URL), RegEx 테스터, JWT 디코더
- SQL 포매터, YAML/JSON 변환, XML 포매터, CSV 뷰어

### 텍스트 도구 (7가지)
- UUID/ULID 생성기, 비밀번호 생성기, 케이스 변환기
- 슬러그 생성기, 마크다운 에디터, 문자 이스케이프, 랜덤 문자열 생성기

### 숫자 도구 (3가지)
- 진법 변환기, Unix 타임스탐프 변환, 바이트 단위 계산기

### 웹 도구 (4가지)
- HTTP 상태 코드 레퍼런스, MIME 타입 레퍼런스
- META 태그 생성기, URL 파서/빌더

### 디자인 도구 (3가지)
- CSS 그라디언트 생성기, 색상 대비 검사기 (WCAG 2.1)
- 이미지 색상 팔레트 추출기

### 유틸리티 도구 (1가지)
- 로또번호 생성기

### Cron 도구 (1가지)
- Cron 표현식 파서

## 빠른 시작

### 개발 서버 실행

```bash
npm run dev
# 또는
pnpm dev
# 또는
yarn dev
```

[http://localhost:3000](http://localhost:3000)을 브라우저에서 열어보세요.

### 환경 변수 설정

`.env.local` 파일을 생성하고 다음 변수들을 설정하세요:

```env
DATABASE_URL=your_neondb_connection_string
AUTH_GOOGLE_ID=your_google_oauth_client_id
AUTH_GOOGLE_SECRET=your_google_oauth_client_secret
AUTH_SECRET=your_nextauth_secret
NEXTAUTH_URL=http://localhost:3000
```

### 데이터베이스 마이그레이션

```bash
npm run db:push
```

## 기술 스택

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript 5.x
- **Styling**: Tailwind CSS v4
- **UI Library**: shadcn/ui
- **Database**: NeonDB (Serverless PostgreSQL)
- **ORM**: Drizzle ORM
- **Authentication**: NextAuth.js v5 (Google OAuth)
- **Deployment**: Vercel

## 개발 및 배포

### 빌드

```bash
npm run build
```

### 테스트

```bash
npm run test
```

### Vercel에 배포

```bash
npm run deploy
```

또는 [Vercel Platform](https://vercel.com)에서 직접 배포할 수 있습니다.

## 라이선스

MIT
