# Tech Stack: DG Web Tools

## 핵심 기술

### Frontend
- **Next.js 16** (App Router, React Server Components)
- **TypeScript 5.x**
- **Tailwind CSS v4**
- **shadcn/ui** (Radix UI 기반 컴포넌트)

### Backend
- **Next.js API Routes / Server Actions**
- **NextAuth.js v5** (Google OAuth)

### Database
- **NeonDB** (Serverless PostgreSQL)
- **Drizzle ORM** (타입 안전한 쿼리)

### 배포
- **Vercel** (Edge Network)
- **Vercel Analytics** (선택적)

## 의존성 목록

### 핵심 패키지
- **next**: 16.0.0 (App Router, React Server Components)
- **react**: 19.0.0
- **react-dom**: 19.0.0
- **typescript**: 5.x (strict mode)

### UI & Styling
- **tailwindcss**: 4.0.0
- **@tailwindcss/forms**: Form 스타일링
- **shadcn/ui**: Radix UI 기반 컴포넌트 (card, input, button, textarea, tabs, badge 등)
- **lucide-react**: 아이콘 라이브러리
- **next-themes**: 다크모드 관리

### Authentication & Database
- **next-auth**: 5.0.0 (NextAuth.js v5)
- **@auth/drizzle-adapter**: Drizzle ORM 어댑터
- **drizzle-orm**: latest (타입 안전한 ORM)
- **@neondatabase/serverless**: NeonDB 클라이언트

### 유틸리티 라이브러리
- **js-yaml**: 4.1.0 (YAML ↔ JSON 변환)
- **sql-formatter**: 15.4.0 (SQL 포매팅)
- **marked**: 15.0.0 (마크다운 렌더링)
- **papaparse**: 5.4.0 (CSV 파싱/변환)
- **cronstrue**: 2.52.0 (Cron 표현식 해석)
- **zod**: 3.x (스키마 검증)

### Notifications & Toasts
- **sonner**: Toast 알림 라이브러리

### 개발 도구
- **eslint**: 코드 품질 검사
- **prettier**: 코드 포매팅
- **vitest**: 단위 테스트
- **@vitest/ui**: Vitest UI
- **playwright**: E2E 테스트

### 선택적 패키지
- **vercel-analytics**: 성능 분석 (선택적)

## 아키텍처 패턴

- **App Router**: 파일 기반 라우팅
- **Server Components**: 기본적으로 서버 렌더링
- **Client Components**: 인터랙티브 도구 UI
- **Server Actions**: 폼 제출 및 DB 뮤테이션
- **Edge Runtime**: 인증 미들웨어

## 프로젝트 구조 (계획)

```
src/
├── app/
│   ├── (auth)/          # 인증 관련 라우트
│   ├── (tools)/         # 도구 라우트
│   │   ├── developer/   # 개발자 도구
│   │   ├── utility/     # 유틸리티
│   │   ├── design/      # 디자인 도구
│   │   └── converter/   # 변환 도구
│   ├── board/           # 커뮤니티 게시판
│   ├── api/             # API 라우트
│   └── layout.tsx
├── components/
│   ├── ui/              # shadcn 컴포넌트
│   ├── tools/           # 도구별 컴포넌트
│   └── layout/          # 레이아웃 컴포넌트
├── lib/
│   ├── db/              # Drizzle schema & queries
│   ├── auth/            # NextAuth 설정
│   └── utils/           # 공통 유틸
└── hooks/               # 커스텀 훅
```

## 환경 변수

```env
DATABASE_URL=           # NeonDB connection string
AUTH_GOOGLE_ID=         # Google OAuth Client ID
AUTH_GOOGLE_SECRET=     # Google OAuth Client Secret
AUTH_SECRET=            # NextAuth secret
NEXTAUTH_URL=           # 배포 URL
```

## 코드 품질

- ESLint + Prettier
- TypeScript strict mode
- Vitest (단위 테스트)
- Playwright (E2E 테스트)
