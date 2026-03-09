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

## 의존성 목록 (예상)

```json
{
  "dependencies": {
    "next": "^16.0.0",
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "next-auth": "^5.0.0",
    "drizzle-orm": "latest",
    "@neondatabase/serverless": "latest",
    "tailwindcss": "^4.0.0",
    "zod": "^3.0.0"
  }
}
```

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
