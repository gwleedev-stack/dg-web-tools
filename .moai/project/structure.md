# Project Structure: DG Web Tools

## 상태: 신규 프로젝트 (Greenfield)

현재 코드베이스 없음. 새로 생성 예정.

## 계획된 디렉토리 구조

```
dg_web_tools/
├── .moai/                    # MoAI 설정
│   ├── config/
│   ├── project/
│   └── specs/
├── src/
│   ├── app/                  # Next.js App Router
│   │   ├── (marketing)/      # 랜딩 페이지, about
│   │   ├── tools/            # 도구 메인 페이지
│   │   │   ├── developer/    # 개발자 도구
│   │   │   │   ├── formatter/
│   │   │   │   ├── diff/
│   │   │   │   ├── hash/
│   │   │   │   ├── encoder/
│   │   │   │   ├── json/
│   │   │   │   ├── regex/
│   │   │   │   └── jwt/
│   │   │   ├── utility/      # 유틸리티 도구
│   │   │   ├── design/       # 디자인 도구
│   │   │   └── converter/    # 변환 도구
│   │   ├── board/            # 커뮤니티 게시판
│   │   │   ├── [category]/
│   │   │   └── [id]/
│   │   ├── profile/          # 사용자 프로필, 히스토리
│   │   ├── api/              # API Routes
│   │   │   ├── auth/
│   │   │   ├── history/
│   │   │   └── board/
│   │   ├── layout.tsx
│   │   ├── page.tsx          # 홈 페이지
│   │   └── globals.css
│   ├── components/
│   │   ├── ui/               # shadcn/ui 컴포넌트
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   └── Footer.tsx
│   │   ├── tools/            # 도구별 컴포넌트
│   │   └── board/            # 게시판 컴포넌트
│   ├── lib/
│   │   ├── db/
│   │   │   ├── schema.ts     # Drizzle 스키마
│   │   │   ├── queries/      # DB 쿼리
│   │   │   └── index.ts
│   │   ├── auth.ts           # NextAuth 설정
│   │   └── utils.ts
│   ├── hooks/
│   └── types/
├── public/
├── drizzle/                  # Drizzle 마이그레이션
├── tests/
├── package.json
├── next.config.ts
├── tailwind.config.ts
├── drizzle.config.ts
└── tsconfig.json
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

## 도구 카탈로그 (slug 기준)

| slug | 이름 | 카테고리 | 우선순위 |
|------|------|---------|---------|
| code-formatter | 코드 정렬 | developer | P1 |
| code-diff | 코드 비교 | developer | P1 |
| hash-generator | 암호화/해시 | developer | P1 |
| json-formatter | JSON 포매터 | developer | P1 |
| encoder-decoder | 인코딩 변환 | developer | P1 |
| regex-tester | RegEx 테스터 | developer | P1 |
| jwt-decoder | JWT 디코더 | developer | P1 |
| html-entities | HTML 특수문자 | developer | P2 |
| ascii-table | ASCII 코드표 | developer | P2 |
| char-counter | 글자수 세기 | utility | P2 |
| qr-generator | QR코드 생성 | converter | P2 |
| date-calculator | 날짜 계산기 | utility | P2 |
| color-converter | 색상 변환 | design | P2 |
| favicon-generator | 파비콘 생성 | design | P2 |
| image-compress | 이미지 압축 | design | P3 |
