---
spec_id: SPEC-TOOLS-002
title: DG Web Tools 확장 도구 및 플랫폼 UX 개선 - 인수 기준
version: 1.0.0
created: 2026-03-10
updated: 2026-03-10
author: note
---

# SPEC-TOOLS-002 인수 기준 (Acceptance Criteria)

## 1. 타입 시스템 확장 (AC-TYPE)

### AC-TYPE-001: ToolCategory 타입 확장
```gherkin
Given ToolCategory 타입이 정의되어 있을 때
When 'text', 'number', 'web' 카테고리 값을 사용하면
Then TypeScript 컴파일 오류 없이 정상 동작해야 한다

Given TOOLS_REGISTRY에 신규 도구가 등록되어 있을 때
When 홈페이지 또는 카테고리 페이지를 로드하면
Then 해당 카테고리에 등록된 도구가 자동으로 표시되어야 한다
```

### AC-TYPE-002: 카테고리 라우팅
```gherkin
Given 신규 카테고리 'text'에 도구가 등록되어 있을 때
When /tools/text/uuid-generator 경로에 접근하면
Then UUID/ULID 생성기 페이지가 정상적으로 렌더링되어야 한다

Given 존재하지 않는 카테고리 경로에 접근할 때
When /tools/invalid-category/some-tool 로 접근하면
Then 404 Not Found 페이지가 표시되어야 한다
```

---

## 2. 텍스트/문자열 도구 (AC-TEXT)

### AC-TEXT-001: UUID/ULID 생성기
```gherkin
Given UUID/ULID 생성기 페이지에 접근했을 때
When "UUID v4 생성" 버튼을 클릭하면
Then RFC 4122 형식의 UUID v4가 생성되어 표시되어야 한다
And 복사 버튼 클릭 시 클립보드에 복사되고 토스트 알림이 표시되어야 한다

Given UUID/ULID 생성기에서 ULID 탭을 선택했을 때
When "생성" 버튼을 클릭하면
Then 26자 Crockford Base32 형식의 ULID가 생성되어야 한다
And 생성된 ULID은 시간순으로 정렬 가능해야 한다
```

### AC-TEXT-002: 비밀번호 생성기
```gherkin
Given 비밀번호 생성기 페이지에서 길이를 16으로, 대문자/소문자/숫자/특수문자를 모두 활성화했을 때
When "생성" 버튼을 클릭하면
Then 16자의 비밀번호가 생성되고 모든 문자 유형이 포함되어야 한다
And 강도 표시기가 "매우 강함"으로 표시되어야 한다

Given 비밀번호 생성기에서 숫자만 선택하고 길이를 4로 설정했을 때
When "생성" 버튼을 클릭하면
Then 4자리 숫자 비밀번호가 생성되어야 한다
And 강도 표시기가 "약함"으로 표시되어야 한다
```

### AC-TEXT-003: 케이스 변환기
```gherkin
Given 케이스 변환기 페이지에서 "hello world example"을 입력했을 때
When 300ms debounce 후 변환이 완료되면
Then camelCase: "helloWorldExample"이 표시되어야 한다
And snake_case: "hello_world_example"이 표시되어야 한다
And kebab-case: "hello-world-example"이 표시되어야 한다
And PascalCase: "HelloWorldExample"이 표시되어야 한다
And SCREAMING_SNAKE_CASE: "HELLO_WORLD_EXAMPLE"이 표시되어야 한다

Given 빈 문자열을 입력했을 때
When 변환이 실행되면
Then 모든 결과 필드가 빈 문자열로 표시되어야 한다
```

### AC-TEXT-004: 슬러그 생성기
```gherkin
Given 슬러그 생성기에 "Hello World! 2024"를 입력했을 때
When 변환이 완료되면
Then "hello-world-2024" 슬러그가 생성되어야 한다

Given 슬러그 생성기에 "안녕하세요 세상"을 입력했을 때
When 변환이 완료되면
Then 로마자로 변환된 URL-safe 슬러그가 생성되어야 한다
And 슬러그에 한국어 문자가 포함되지 않아야 한다
```

### AC-TEXT-005: 마크다운 에디터
```gherkin
Given 마크다운 에디터에 "# 제목\n**굵은 텍스트**"를 입력했을 때
When 미리보기 영역이 갱신되면
Then <h1> 태그로 "제목"이, <strong> 태그로 "굵은 텍스트"가 렌더링되어야 한다

Given 마크다운 에디터에 "<script>alert('xss')</script>"를 입력했을 때
When 미리보기 영역이 갱신되면
Then script 태그가 실행되지 않고 이스케이프 처리되어야 한다
```

### AC-TEXT-006: 문자 이스케이프
```gherkin
Given 문자 이스케이프 도구에 '<div class="test">'를 입력했을 때
When HTML 이스케이프 탭을 선택하면
Then "&lt;div class=&quot;test&quot;&gt;"가 출력되어야 한다

Given 문자 이스케이프 도구에 "It's a \"test\""를 입력했을 때
When SQL 이스케이프 탭을 선택하면
Then "It''s a \"test\"" (작은따옴표 이중화)가 출력되어야 한다
```

### AC-TEXT-007: 랜덤 문자열 생성기
```gherkin
Given 랜덤 문자열 생성기에서 길이 32, 문자셋 "HEX"를 선택했을 때
When "생성" 버튼을 클릭하면
Then 32자의 16진수 문자열(0-9, a-f)이 생성되어야 한다
```

---

## 3. 숫자/수학 도구 (AC-NUM)

### AC-NUM-001: 진법 변환기
```gherkin
Given 진법 변환기 10진수 입력 필드에 "255"를 입력했을 때
When 변환이 완료되면
Then 2진수: "11111111", 8진수: "377", 16진수: "FF"가 표시되어야 한다

Given 진법 변환기 16진수 입력 필드에 "1A"를 입력했을 때
When 변환이 완료되면
Then 10진수: "26", 2진수: "11010", 8진수: "32"가 표시되어야 한다

Given 진법 변환기에 유효하지 않은 값(예: 2진수 필드에 "2")을 입력했을 때
When 입력 검증이 실행되면
Then 오류 메시지가 표시되고 다른 필드는 갱신되지 않아야 한다
```

### AC-NUM-002: Unix 타임스탬프 변환기
```gherkin
Given Unix 타임스탬프 변환기에 "0"을 입력했을 때
When 변환이 완료되면
Then "1970-01-01 00:00:00 UTC" 날짜가 표시되어야 한다

Given Unix 타임스탬프 변환기에서 "현재 시간" 버튼을 클릭했을 때
When 현재 타임스탬프가 채워지면
Then 입력 필드에 현재 시각의 Unix 타임스탬프가 표시되어야 한다
And 날짜/시간 필드에 현재 날짜와 시간이 표시되어야 한다
```

### AC-NUM-003: 바이트 단위 계산기
```gherkin
Given 바이트 단위 계산기에 GB 필드에 "1"을 입력했을 때
When IEC(1024 기반) 모드에서 변환이 완료되면
Then Bytes: "1,073,741,824", MB: "1,024", TB: "0.000977"이 표시되어야 한다

Given 바이트 단위 계산기에 GB 필드에 "1"을 입력했을 때
When SI(1000 기반) 모드로 전환하면
Then Bytes: "1,000,000,000", MB: "1,000", TB: "0.001"이 표시되어야 한다
```

---

## 4. 개발자 유틸리티 도구 (AC-DEVUTIL)

### AC-DEVUTIL-001: SQL 포매터
```gherkin
Given SQL 포매터에 "SELECT a,b FROM users WHERE id=1 AND name='test'"를 입력했을 때
When 포매팅이 완료되면
Then 들여쓰기와 줄바꿈이 적용된 SQL이 출력되어야 한다
And SELECT, FROM, WHERE 키워드가 줄 시작에 위치해야 한다

Given SQL 포매터에 구문 오류가 있는 SQL을 입력했을 때
When 포매팅이 시도되면
Then 최선의 포매팅 결과를 출력하고 경고 메시지를 표시해야 한다
```

### AC-DEVUTIL-002: YAML/JSON 변환기
```gherkin
Given YAML/JSON 변환기의 YAML 입력에 "name: test\nage: 30"을 입력했을 때
When 변환이 완료되면
Then JSON 출력에 '{"name":"test","age":30}'이 표시되어야 한다

Given YAML/JSON 변환기의 JSON 입력에 유효하지 않은 JSON을 입력했을 때
When 변환이 시도되면
Then 오류 메시지가 표시되고 YAML 출력은 갱신되지 않아야 한다
```

### AC-DEVUTIL-003: XML 포매터
```gherkin
Given XML 포매터에 "<root><child>text</child></root>"를 입력했을 때
When 포매팅이 완료되면
Then 들여쓰기가 적용된 XML이 출력되어야 한다

Given XML 포매터에 닫는 태그가 없는 XML을 입력했을 때
When 유효성 검사가 실행되면
Then "유효하지 않은 XML" 오류 메시지가 표시되어야 한다
```

### AC-DEVUTIL-004: CSV 뷰어/변환기
```gherkin
Given CSV 뷰어에 "name,age\nAlice,30\nBob,25" 데이터를 입력했을 때
When 파싱이 완료되면
Then 2행 2열의 테이블이 헤더와 함께 표시되어야 한다
And "JSON으로 변환" 버튼 클릭 시 JSON 배열이 출력되어야 한다

Given 10MB를 초과하는 CSV 파일을 업로드했을 때
When 파일 크기 검증이 실행되면
Then "파일 크기가 10MB를 초과합니다" 오류가 표시되어야 한다
```

### AC-DEVUTIL-005: Cron 표현식 파서
```gherkin
Given Cron 파서에 "*/5 * * * *"를 입력했을 때
When 해석이 완료되면
Then "매 5분마다" 설명이 표시되어야 한다
And 다음 5회 실행 시간이 날짜/시간 형식으로 표시되어야 한다

Given Cron 파서에 유효하지 않은 표현식 "* * * *"를 입력했을 때
When 검증이 실행되면
Then "유효하지 않은 Cron 표현식" 오류가 표시되어야 한다
```

### AC-DEVUTIL-006: CSS 그라디언트 생성기
```gherkin
Given CSS 그라디언트 생성기에서 2개 색상 스톱(#ff0000, #0000ff)과 방향 90deg를 설정했을 때
When 미리보기가 갱신되면
Then 미리보기 영역에 빨강에서 파랑으로의 그라디언트가 표시되어야 한다
And CSS 코드 "linear-gradient(90deg, #ff0000, #0000ff)"가 출력되어야 한다
```

### AC-DEVUTIL-007: 색상 대비 검사기
```gherkin
Given 전경색 #000000, 배경색 #FFFFFF를 입력했을 때
When 대비율 계산이 완료되면
Then 대비율 "21:1"이 표시되어야 한다
And WCAG AA: "통과", WCAG AAA: "통과"로 표시되어야 한다

Given 전경색 #777777, 배경색 #FFFFFF를 입력했을 때
When 대비율 계산이 완료되면
Then 대비율이 4.5:1 미만으로 표시되어야 한다
And WCAG AA: "실패"로 표시되어야 한다
```

### AC-DEVUTIL-008: 코드 미니파이어
```gherkin
Given 코드 미니파이어에 HTML 모드로 "  <div>  \n  <p>  hello  </p>  \n  </div>  "를 입력했을 때
When 미니파이가 완료되면
Then 불필요한 공백과 줄바꿈이 제거된 HTML이 출력되어야 한다
And 크기 감소율(%)이 표시되어야 한다
```

---

## 5. 웹/네트워크 참조 도구 (AC-WEB)

### AC-WEB-001: HTTP 상태 코드 레퍼런스
```gherkin
Given HTTP 상태 코드 레퍼런스 페이지에 접근했을 때
When 페이지가 로드되면
Then 1xx~5xx 카테고리별로 상태 코드 목록이 표시되어야 한다
And 각 코드에 이름과 간단한 설명이 포함되어야 한다

Given 검색 필드에 "404"를 입력했을 때
When 검색 결과가 필터링되면
Then "404 Not Found" 항목만 표시되어야 한다
```

### AC-WEB-002: MIME 타입 레퍼런스
```gherkin
Given MIME 타입 레퍼런스에서 ".json"을 검색했을 때
When 검색 결과가 표시되면
Then "application/json" MIME 타입이 표시되어야 한다

Given MIME 타입 레퍼런스에서 "image/png"를 검색했을 때
When 검색 결과가 표시되면
Then ".png" 확장자가 표시되어야 한다
```

### AC-WEB-003: META 태그 생성기
```gherkin
Given META 태그 생성기에서 제목 "My Site", 설명 "A great site", OG 이미지 URL을 입력했을 때
When 태그가 생성되면
Then <title>, <meta name="description">, <meta property="og:title">, <meta property="og:image"> 태그가 생성되어야 한다
And 생성된 HTML 코드가 복사 가능한 코드 블록으로 표시되어야 한다
```

### AC-WEB-004: URL 파서/빌더
```gherkin
Given URL 파서에 "https://example.com:8080/path?key=value&foo=bar#section"을 입력했을 때
When 파싱이 완료되면
Then protocol: "https:", host: "example.com:8080", pathname: "/path", search: "?key=value&foo=bar", hash: "#section"이 분리되어 표시되어야 한다

Given URL 빌더에서 query parameter "newKey=newValue"를 추가했을 때
When URL이 재조립되면
Then 기존 파라미터에 "newKey=newValue"가 추가된 URL이 표시되어야 한다
```

---

## 6. 이미지/디자인 도구 (AC-IMAGE)

### AC-IMAGE-001: 이미지 색상 팔레트 추출기
```gherkin
Given 이미지 색상 팔레트 추출기에 컬러 이미지를 업로드했을 때
When 분석이 완료되면
Then 5~10개의 대표 색상이 색상 카드로 표시되어야 한다
And 각 색상에 HEX, RGB 값이 표시되어야 한다
And 각 색상 카드에 복사 버튼이 있어야 한다

Given 이미지 업로드 없이 "분석" 버튼을 클릭했을 때
When 버튼이 클릭되면
Then "이미지를 먼저 업로드해주세요" 안내 메시지가 표시되어야 한다
```

---

## 7. 유틸리티 도구 (AC-UTIL)

### AC-UTIL-001: 로또번호 생성기
```gherkin
Given 로또번호 생성기 페이지에서 생성 수량을 5세트로 설정했을 때
When "생성" 버튼을 클릭하면
Then 5세트의 로또번호(각 6개, 1~45 범위, 세트 내 중복 없음)가 표시되어야 한다
And 각 번호는 공식 로또 색상(1~10 노란색, 11~20 파란색, 21~30 빨간색, 31~40 회색, 41~45 녹색)으로 표시되어야 한다

Given 로또번호가 생성된 상태에서
When 동일 버튼을 다시 클릭하면
Then 이전 결과와 다른 새로운 번호 세트가 생성되어야 한다
And 이전 결과는 이력으로 아래에 유지되어야 한다
```

---

## 8. 플랫폼 UX 개선 (AC-UX)

### AC-UX-001: 도구 검색
```gherkin
Given 홈페이지 상단의 검색바에 "json"을 입력했을 때
When 150ms debounce 후 검색이 실행되면
Then "JSON 포매터", "YAML/JSON 변환기" 등 관련 도구가 필터링되어 표시되어야 한다

Given 검색바에 "존재하지않는도구"를 입력했을 때
When 검색 결과가 비어 있으면
Then "일치하는 도구가 없습니다" 메시지가 표시되어야 한다
```

### AC-UX-002: URL 기반 결과 공유
```gherkin
Given 진법 변환기에 "255"를 입력한 상태에서
When "공유 링크 복사" 버튼을 클릭하면
Then URL에 ?value=255 형태의 query parameter가 포함된 링크가 클립보드에 복사되어야 한다

Given 공유된 URL "/tools/number/base-converter?value=255"에 접근했을 때
When 페이지가 로드되면
Then 입력 필드에 "255"가 자동으로 채워지고 변환 결과가 표시되어야 한다
```

### AC-UX-003: 최근 본 도구
```gherkin
Given 비로그인 사용자가 3개의 서로 다른 도구 페이지를 방문했을 때
When 홈페이지로 돌아오면
Then "최근 본 도구" 섹션에 방문한 3개 도구가 최신순으로 표시되어야 한다

Given 11개의 도구 페이지를 순서대로 방문했을 때
When 홈페이지에서 "최근 본 도구"를 확인하면
Then 최근 10개만 표시되고 가장 오래된 1개는 제거되어야 한다
```

### AC-UX-004: 키보드 단축키
```gherkin
Given 도구 페이지에서 입력을 완료한 상태에서
When Ctrl+Enter를 누르면
Then 해당 도구의 주요 동작(변환/생성)이 실행되어야 한다

Given 도구 페이지에서 결과가 표시된 상태에서
When Ctrl+Shift+C를 누르면
Then 결과가 클립보드에 복사되고 토스트 알림이 표시되어야 한다

Given 도구 페이지에서 입력이 있는 상태에서
When Escape를 누르면
Then 모든 입력 필드와 결과가 초기화되어야 한다
```

---

## 9. Unwanted Behavior (금지 사항 검증)

### AC-UNWANTED-001: 클라이언트 사이드 처리
```gherkin
Given 아무 도구 페이지에서 데이터를 처리할 때
When 브라우저 네트워크 탭을 모니터링하면
Then 도구 처리를 위한 외부 API 호출이 없어야 한다
And 모든 처리는 클라이언트 JavaScript로만 수행되어야 한다
```

### AC-UNWANTED-002: debounce 적용
```gherkin
Given 실시간 변환 도구(진법 변환기 등)에서 빠르게 연속 입력할 때
When 100ms 간격으로 10자를 입력하면
Then 매 키 입력마다 변환이 실행되지 않고 300ms debounce 후 1회만 실행되어야 한다
```

### AC-UNWANTED-003: 번들 크기 관리
```gherkin
Given 신규 라이브러리(sql-formatter, js-yaml 등)를 추가할 때
When 빌드를 실행하면
Then 해당 라이브러리는 dynamic import로 로드되어야 한다
And 초기 페이지 번들에 포함되지 않아야 한다
```

---

## 10. Quality Gate (품질 기준)

### Definition of Done

- [ ] 모든 신규 도구가 TOOLS_REGISTRY에 등록되어 있다
- [ ] 각 도구에 대한 단위 테스트가 작성되어 있다 (비즈니스 로직)
- [ ] 각 도구 페이지가 모바일 반응형으로 동작한다
- [ ] 키보드 단축키가 모든 도구에 일관되게 적용되어 있다
- [ ] 복사 기능이 모든 출력 영역에 적용되어 있다
- [ ] debounce가 모든 실시간 변환 도구에 적용되어 있다
- [ ] 외부 라이브러리가 dynamic import로 로드되고 있다
- [ ] TypeScript strict 모드에서 컴파일 오류가 없다
- [ ] ESLint 경고/오류가 없다
- [ ] Lighthouse Performance 점수 90 이상 (각 도구 페이지)

### 테스트 범위

- 단위 테스트: 각 도구의 변환/생성 로직 (Vitest)
- 컴포넌트 테스트: 입력/출력 UI 상호작용 (React Testing Library)
- E2E 테스트: 주요 사용자 시나리오 (Playwright) - P1, P2 도구 대상
- 접근성 테스트: 키보드 네비게이션, 스크린 리더 호환성
