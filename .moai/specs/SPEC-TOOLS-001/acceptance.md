---
spec_id: SPEC-TOOLS-001
title: DG Web Tools Platform - 인수 기준
version: 1.0.0
created: 2026-03-09
updated: 2026-03-09
author: note
---

# SPEC-TOOLS-001: 인수 기준 (Acceptance Criteria)

## Quality Gate

- 테스트 커버리지: 85% 이상
- Lighthouse Performance: 90점 이상
- TypeScript strict mode: 에러 0개
- ESLint: 경고 0개
- 보안 취약점: 0개 (npm audit)
- 빌드 성공: Vercel 배포 가능

---

## AC-INIT: 프로젝트 초기화

### AC-INIT-001: Next.js 16 프로젝트 구조

```gherkin
Given Next.js 16 프로젝트가 초기화되었을 때
When pnpm run build 명령을 실행하면
Then 빌드가 에러 없이 성공해야 한다
And TypeScript strict mode가 활성화되어 있어야 한다
And App Router 구조로 라우팅이 동작해야 한다
```

### AC-INIT-002: 반응형 레이아웃

```gherkin
Given 홈 페이지에 접근했을 때
When 뷰포트 너비를 320px로 설정하면
Then 모든 UI 요소가 가로 스크롤 없이 표시되어야 한다

When 뷰포트 너비를 1920px로 설정하면
Then 그리드 레이아웃이 최대 4열로 표시되어야 한다
```

---

## AC-DESIGN: 디자인 시스템

### AC-DESIGN-001: 커스텀 테마

```gherkin
Given 애플리케이션이 로드되었을 때
When 라이트 모드에서 UI를 확인하면
Then 배경색이 화이트/라이트 그레이 계열이어야 한다
And 포인트 컬러가 인디고/슬레이트 계열이어야 한다
And 보라색(#800080~#9370DB 범위) 계열 컬러가 어디에도 사용되지 않아야 한다
```

### AC-DESIGN-002: 다크모드

```gherkin
Given 사용자가 라이트 모드에서 페이지를 보고 있을 때
When 다크모드 토글 버튼을 클릭하면
Then 테마가 다크 모드로 전환되어야 한다
And 페이지 새로고침 후에도 다크 모드가 유지되어야 한다

Given 사용자가 다크 모드에서 페이지를 보고 있을 때
When 다크모드 토글 버튼을 클릭하면
Then 테마가 라이트 모드로 전환되어야 한다
```

### AC-DESIGN-003: Geist 폰트

```gherkin
Given 애플리케이션이 로드되었을 때
When 텍스트 요소의 font-family를 검사하면
Then Geist 폰트가 적용되어 있어야 한다
And 폴백 폰트로 시스템 폰트가 지정되어 있어야 한다
```

### AC-DESIGN-004: 도구 카드 UI

```gherkin
Given 홈 페이지에 접근했을 때
When 도구 카드 목록이 표시되면
Then 각 카드에 도구 이름, 설명, 카테고리 라벨이 표시되어야 한다
And 카드 클릭 시 해당 도구 페이지로 이동해야 한다
And 카드는 그리드 레이아웃으로 정렬되어야 한다
```

---

## AC-AUTH: 인증

### AC-AUTH-001: Google OAuth 로그인

```gherkin
Given 사용자가 로그아웃 상태일 때
When "Google로 로그인" 버튼을 클릭하면
Then Google OAuth 동의 화면이 표시되어야 한다

Given Google 인증이 완료되었을 때
When 콜백 처리가 완료되면
Then 사용자 정보가 DB에 저장/갱신되어야 한다
And 세션이 생성되어야 한다
And 네비게이션에 사용자 아바타가 표시되어야 한다
```

### AC-AUTH-002: 비로그인 도구 접근

```gherkin
Given 사용자가 로그아웃 상태일 때
When 개발자 도구 페이지에 접근하면
Then 도구를 제한 없이 사용할 수 있어야 한다
And 로그인 관련 차단이 발생하지 않아야 한다
```

### AC-AUTH-003: 인증 보호

```gherkin
Given 사용자가 로그아웃 상태일 때
When /profile/history에 접근하면
Then 로그인 페이지로 리다이렉트되어야 한다

When /board/write에 접근하면
Then 로그인 페이지로 리다이렉트되어야 한다
```

### AC-AUTH-004: 로그아웃

```gherkin
Given 사용자가 로그인 상태일 때
When 프로필 메뉴에서 "로그아웃"을 클릭하면
Then 세션이 종료되어야 한다
And 홈 페이지로 리다이렉트되어야 한다
And 네비게이션이 로그아웃 상태로 변경되어야 한다
```

---

## AC-DB: 데이터베이스

### AC-DB-001: NeonDB 연결

```gherkin
Given NeonDB 환경 변수가 설정되어 있을 때
When 애플리케이션이 시작되면
Then DB 연결이 성공해야 한다
And Drizzle ORM으로 쿼리가 동작해야 한다
```

### AC-DB-002: 스키마 마이그레이션

```gherkin
Given Drizzle 스키마가 정의되어 있을 때
When drizzle-kit push 명령을 실행하면
Then 모든 테이블(users, tool_history, favorites, posts, comments)이 생성되어야 한다
And 외래 키 관계가 올바르게 설정되어야 한다
```

---

## AC-TOOL: 개발자 도구

### AC-TOOL-001: 코드 포매터

```gherkin
Given 코드 포매터 페이지에 접근했을 때
When 들여쓰기가 잘못된 JavaScript 코드를 입력하고 "Format" 버튼을 클릭하면
Then 올바르게 들여쓰기된 코드가 출력되어야 한다

When HTML 코드를 입력하고 언어를 "HTML"로 선택한 후 "Format" 버튼을 클릭하면
Then HTML이 올바르게 정렬되어야 한다

When 빈 입력으로 "Format" 버튼을 클릭하면
Then 적절한 안내 메시지가 표시되어야 한다
```

### AC-TOOL-002: 코드 Diff 비교

```gherkin
Given 코드 비교 페이지에 접근했을 때
When 왼쪽과 오른쪽 입력 영역에 서로 다른 코드를 입력하고 "Compare" 버튼을 클릭하면
Then 차이점이 색상으로 하이라이트되어야 한다
And 추가된 줄은 초록색, 삭제된 줄은 빨간색으로 표시되어야 한다

When "인라인" 뷰를 선택하면
Then 변경사항이 단일 뷰에 표시되어야 한다

When "사이드바이사이드" 뷰를 선택하면
Then 원본과 수정본이 나란히 표시되어야 한다
```

### AC-TOOL-003: 해시 생성기

```gherkin
Given 해시 생성기 페이지에 접근했을 때
When "hello" 텍스트를 입력하고 "SHA-256"을 선택하면
Then 올바른 SHA-256 해시 값이 출력되어야 한다
And 해시 값은 소문자 16진수 문자열이어야 한다

When "bcrypt"를 선택하고 솔트 라운드를 10으로 설정하면
Then bcrypt 해시 값이 "$2a$" 또는 "$2b$" 접두사로 시작해야 한다
```

### AC-TOOL-004: JSON 포매터

```gherkin
Given JSON 포매터 페이지에 접근했을 때
When 유효한 JSON 문자열을 입력하면
Then 실시간으로 "Valid JSON" 상태가 표시되어야 한다

When "Format" 버튼을 클릭하면
Then 들여쓰기된 JSON이 출력되어야 한다

When 유효하지 않은 JSON 문자열을 입력하면
Then 실시간으로 에러 위치와 메시지가 표시되어야 한다

When "Minify" 버튼을 클릭하면
Then 공백과 줄바꿈이 제거된 JSON이 출력되어야 한다
```

### AC-TOOL-005: 인코더/디코더

```gherkin
Given 인코더/디코더 페이지에 접근했을 때
When "Hello World" 텍스트를 입력하고 "Base64 Encode"를 선택하면
Then "SGVsbG8gV29ybGQ=" 결과가 출력되어야 한다

When "SGVsbG8gV29ybGQ=" 텍스트를 입력하고 "Base64 Decode"를 선택하면
Then "Hello World" 결과가 출력되어야 한다

When 한글 텍스트를 입력하고 "URL Encode"를 선택하면
Then 올바르게 인코딩된 결과가 출력되어야 한다
```

### AC-TOOL-006: RegEx 테스터

```gherkin
Given RegEx 테스터 페이지에 접근했을 때
When 패턴 "\d+" 와 테스트 문자열 "abc 123 def 456"을 입력하면
Then "123"과 "456"이 하이라이트되어야 한다
And 매칭 수가 2로 표시되어야 한다

When 캡처 그룹이 포함된 패턴 "(\w+)@(\w+)" 를 사용하면
Then 캡처 그룹 정보가 별도로 표시되어야 한다

When 잘못된 정규식 패턴을 입력하면
Then 에러 메시지가 표시되어야 한다
```

### AC-TOOL-007: JWT 디코더

```gherkin
Given JWT 디코더 페이지에 접근했을 때
When 유효한 JWT 토큰을 입력하면
Then Header, Payload, Signature 섹션이 각각 표시되어야 한다
And Header와 Payload는 JSON 형식으로 포매팅되어야 한다

When JWT에 exp 클레임이 있으면
Then 만료 시간이 사람이 읽을 수 있는 형식으로 표시되어야 한다
And 만료 여부(만료됨/유효함)가 표시되어야 한다

When 유효하지 않은 JWT 문자열을 입력하면
Then 적절한 에러 메시지가 표시되어야 한다
```

### AC-TOOL-008: 클립보드 복사

```gherkin
Given 도구 결과가 출력되어 있을 때
When "복사" 버튼을 클릭하면
Then 결과가 클립보드에 복사되어야 한다
And "복사 완료" 토스트 메시지가 표시되어야 한다
And 토스트 메시지는 2~3초 후 자동으로 사라져야 한다
```

### AC-TOOL-009: 클라이언트 사이드 처리

```gherkin
Given 개발자 도구를 사용할 때
When 네트워크 탭을 모니터링하면
Then 도구 입력 데이터가 서버로 전송되는 요청이 없어야 한다
And 모든 처리가 브라우저에서 완료되어야 한다
```

---

## AC-HISTORY: 히스토리/즐겨찾기

### AC-HISTORY-001: 히스토리 자동 저장

```gherkin
Given 사용자가 로그인 상태에서 코드 포매터를 사용할 때
When 코드를 포매팅하면
Then tool_history 테이블에 사용 기록이 저장되어야 한다
And 기록에는 tool_slug, 타임스탬프가 포함되어야 한다
```

### AC-HISTORY-002: 히스토리 목록

```gherkin
Given 로그인한 사용자가 /profile/history에 접근했을 때
When 히스토리 목록이 로드되면
Then 최신순으로 사용 기록이 표시되어야 한다
And 날짜별로 그룹화되어 있어야 한다
And 각 항목에서 해당 도구로 바로 이동할 수 있어야 한다
```

### AC-HISTORY-003: 즐겨찾기 토글

```gherkin
Given 로그인한 사용자가 도구 페이지에 있을 때
When 즐겨찾기 버튼(빈 별)을 클릭하면
Then 즐겨찾기에 추가되어야 한다
And 별 아이콘이 채워진 상태로 변경되어야 한다

When 이미 즐겨찾기된 도구에서 별 버튼을 다시 클릭하면
Then 즐겨찾기에서 제거되어야 한다
And 별 아이콘이 빈 상태로 변경되어야 한다
```

### AC-HISTORY-004: 비로그인 시 히스토리

```gherkin
Given 사용자가 로그아웃 상태일 때
When 도구를 사용하면
Then 히스토리가 저장되지 않아야 한다
And 즐겨찾기 버튼은 표시되지 않거나 로그인 유도 메시지를 보여야 한다
```

---

## AC-BOARD: 게시판

### AC-BOARD-001: 게시글 목록

```gherkin
Given /board 페이지에 접근했을 때
When 게시글 목록이 로드되면
Then 최신순으로 정렬된 게시글이 표시되어야 한다
And 각 항목에 제목, 작성자, 작성일, 조회수가 표시되어야 한다
And 페이지네이션이 동작해야 한다 (페이지당 20개)

When "Q&A" 카테고리를 선택하면
Then Q&A 카테고리 게시글만 필터링되어야 한다
```

### AC-BOARD-002: 게시글 작성

```gherkin
Given 로그인한 사용자가 /board/write에 접근했을 때
When 카테고리를 선택하고 제목과 본문을 입력한 후 "등록" 버튼을 클릭하면
Then 게시글이 저장되어야 한다
And 작성된 게시글 상세 페이지로 리다이렉트되어야 한다

When 제목을 입력하지 않고 "등록" 버튼을 클릭하면
Then "제목을 입력해주세요" 에러 메시지가 표시되어야 한다

When 본문을 입력하지 않고 "등록" 버튼을 클릭하면
Then "내용을 입력해주세요" 에러 메시지가 표시되어야 한다
```

### AC-BOARD-003: 게시글 상세

```gherkin
Given 게시글 상세 페이지에 접근했을 때
When 페이지가 로드되면
Then 제목, 본문, 작성자, 작성일이 표시되어야 한다
And 조회수가 1 증가해야 한다
And 하단에 댓글 목록이 표시되어야 한다
```

### AC-BOARD-004: 댓글 작성

```gherkin
Given 로그인한 사용자가 게시글 상세 페이지에 있을 때
When 댓글을 입력하고 "등록" 버튼을 클릭하면
Then 댓글이 댓글 목록에 추가되어야 한다
And 작성자 이름과 작성 시간이 표시되어야 한다

When 빈 댓글로 "등록" 버튼을 클릭하면
Then 에러 메시지가 표시되어야 한다
```

### AC-BOARD-005: 수정/삭제 권한

```gherkin
Given 로그인한 사용자가 본인이 작성한 게시글을 보고 있을 때
When 게시글 상세 페이지에서 확인하면
Then "수정"과 "삭제" 버튼이 표시되어야 한다

Given 다른 사용자가 작성한 게시글을 보고 있을 때
When 게시글 상세 페이지에서 확인하면
Then "수정"과 "삭제" 버튼이 표시되지 않아야 한다
```

---

## AC-DEPLOY: 배포

### AC-DEPLOY-001: Vercel 배포

```gherkin
Given 프로젝트가 Vercel에 연결되어 있을 때
When main 브랜치에 푸시하면
Then 자동으로 프로덕션 배포가 시작되어야 한다
And 빌드가 에러 없이 완료되어야 한다
And 배포된 사이트가 정상 동작해야 한다
```

### AC-DEPLOY-002: 환경 변수

```gherkin
Given Vercel에 환경 변수가 설정되어 있을 때
When 애플리케이션이 시작되면
Then DATABASE_URL로 NeonDB에 연결되어야 한다
And Google OAuth가 정상 동작해야 한다
And 환경 변수가 클라이언트 코드에 노출되지 않아야 한다
```

---

## AC-PERF: 성능

### AC-PERF-001: Lighthouse 점수

```gherkin
Given 프로덕션 빌드가 배포되었을 때
When Lighthouse 감사를 실행하면
Then Performance 점수가 90점 이상이어야 한다
And Accessibility 점수가 80점 이상이어야 한다
And Best Practices 점수가 90점 이상이어야 한다
And SEO 점수가 90점 이상이어야 한다
```

### AC-PERF-002: 도구 응답 시간

```gherkin
Given 개발자 도구를 사용할 때
When 일반적인 크기의 입력(1KB 이하)을 처리하면
Then 결과가 100ms 이내에 표시되어야 한다
```

### AC-PERF-003: 페이지 로드

```gherkin
Given 사용자가 홈 페이지에 처음 접근할 때
When 페이지 로드가 완료되면
Then First Contentful Paint (FCP)가 1.5초 이내여야 한다
And Largest Contentful Paint (LCP)가 2.5초 이내여야 한다
```

---

## AC-SEC: 보안

### AC-SEC-001: XSS 방지

```gherkin
Given 게시판에서 글을 작성할 때
When 본문에 <script>alert('xss')</script> 를 입력하면
Then 스크립트가 실행되지 않아야 한다
And 텍스트로 이스케이프되어 표시되어야 한다
```

### AC-SEC-002: 인증 보호 라우트

```gherkin
Given 사용자가 로그아웃 상태일 때
When /api/history에 직접 요청을 보내면
Then 401 Unauthorized 응답을 받아야 한다

When /api/board (POST) 에 직접 요청을 보내면
Then 401 Unauthorized 응답을 받아야 한다
```

### AC-SEC-003: Rate Limiting

```gherkin
Given 사용자가 게시글 작성 API에 요청을 보낼 때
When 1분 내에 10회 이상 요청하면
Then 429 Too Many Requests 응답을 받아야 한다
And 재시도 가능 시간이 안내되어야 한다
```

---

## Edge Cases (예외 상황)

### EC-001: 네트워크 오류

```gherkin
Given 사용자가 히스토리를 저장하려 할 때
When 네트워크 연결이 끊긴 경우
Then 도구 사용에는 영향이 없어야 한다 (클라이언트 사이드 도구)
And 히스토리 저장 실패는 조용히 처리되어야 한다 (사용자 경험 방해 금지)
```

### EC-002: 대용량 입력

```gherkin
Given 코드 포매터에 접근했을 때
When 100KB 이상의 코드를 입력하면
Then 성능 저하 경고를 표시하거나
Or 입력 크기를 제한해야 한다
```

### EC-003: 동시 세션

```gherkin
Given 사용자가 여러 탭에서 로그인되어 있을 때
When 한 탭에서 로그아웃하면
Then 다른 탭에서 다음 요청 시 로그아웃 상태로 전환되어야 한다
```

### EC-004: DB 연결 실패

```gherkin
Given NeonDB 연결이 실패했을 때
When 사용자가 도구 페이지에 접근하면
Then 도구 기능은 정상 동작해야 한다 (클라이언트 사이드)
And 로그인/히스토리 등 DB 의존 기능만 비활성화되어야 한다
```

---

## Definition of Done

모든 Phase가 완료되려면 다음 조건을 충족해야 한다:

1. 모든 인수 기준(AC-*) 테스트 통과
2. TypeScript 빌드 에러 0개
3. ESLint 경고/에러 0개
4. Vitest 단위 테스트 커버리지 85% 이상
5. Playwright E2E 테스트 핵심 플로우 통과
6. Lighthouse Performance 90+ 달성
7. 모든 환경 변수가 Vercel에 설정
8. 프로덕션 배포 성공 및 정상 동작 확인
9. 보안 점검 완료 (XSS, CSRF, 인증 보호)
10. 반응형 레이아웃 검증 (320px ~ 1920px)
