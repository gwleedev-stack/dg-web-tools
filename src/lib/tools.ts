/**
 * Tools registry - central source of truth for all available tools
 */
import type { Tool } from '@/types/tools'

export type { Tool }

export const TOOLS_REGISTRY: Tool[] = [
  // Existing Tools (7)
  {
    slug: 'formatter',
    name: '코드 포매터',
    description: 'HTML, CSS, JS, JSON 코드를 자동으로 정렬합니다',
    category: 'developer',
    icon: 'Code',
  },
  {
    slug: 'diff',
    name: '코드 비교',
    description: '두 텍스트의 차이점을 시각적으로 비교합니다',
    category: 'developer',
    icon: 'GitCompare',
  },
  {
    slug: 'hash',
    name: '해시 생성기',
    description: 'MD5, SHA-256, bcrypt 등 해시를 생성합니다',
    category: 'developer',
    icon: 'Lock',
  },
  {
    slug: 'json',
    name: 'JSON 포매터',
    description: 'JSON을 정렬하고 유효성을 검사합니다',
    category: 'developer',
    icon: 'Braces',
  },
  {
    slug: 'encoder',
    name: '인코더/디코더',
    description: 'Base64, URL 인코딩을 변환합니다',
    category: 'developer',
    icon: 'ArrowLeftRight',
  },
  {
    slug: 'regex',
    name: 'RegEx 테스터',
    description: '정규 표현식을 실시간으로 테스트합니다',
    category: 'developer',
    icon: 'Search',
  },
  {
    slug: 'jwt',
    name: 'JWT 디코더',
    description: 'JWT 토큰을 디코딩하고 분석합니다',
    category: 'developer',
    icon: 'Key',
  },

  // Text Category (7)
  {
    slug: 'uuid-generator',
    name: 'UUID/ULID 생성기',
    description: 'UUID v4, v7, ULID을 생성하고 복사합니다',
    category: 'text',
    icon: 'Hash',
  },
  {
    slug: 'password-generator',
    name: '비밀번호 생성기',
    description: '강력한 비밀번호를 생성하고 강도를 측정합니다',
    category: 'text',
    icon: 'ShieldCheck',
  },
  {
    slug: 'case-converter',
    name: '케이스 변환기',
    description: '텍스트를 camelCase, snake_case, kebab-case 등으로 변환합니다',
    category: 'text',
    icon: 'FileText',
  },
  {
    slug: 'slug-generator',
    name: '슬러그 생성기',
    description: 'URL-friendly 슬러그를 생성합니다 (한국어 지원)',
    category: 'text',
    icon: 'Link',
  },
  {
    slug: 'markdown-editor',
    name: '마크다운 에디터',
    description: '마크다운을 실시간으로 렌더링하여 미리보기를 제공합니다',
    category: 'text',
    icon: 'FileCode',
  },
  {
    slug: 'string-escape',
    name: '문자 이스케이프',
    description: 'HTML, JavaScript, SQL 이스케이프/언이스케이프를 제공합니다',
    category: 'text',
    icon: 'Type',
  },
  {
    slug: 'random-string',
    name: '랜덤 문자열 생성기',
    description: '지정된 길이와 문자셋으로 랜덤 문자열을 생성합니다',
    category: 'text',
    icon: 'Shuffle',
  },

  // Number Category (3)
  {
    slug: 'base-converter',
    name: '진법 변환기',
    description: '2진수, 8진수, 10진수, 16진수를 변환합니다',
    category: 'number',
    icon: 'Calculator',
  },
  {
    slug: 'unix-timestamp',
    name: 'Unix 타임스탬프 변환기',
    description: 'Unix 타임스탬프와 날짜/시간을 양방향 변환합니다',
    category: 'number',
    icon: 'Clock',
  },
  {
    slug: 'byte-calculator',
    name: '바이트 단위 계산기',
    description: 'Bytes, KB, MB, GB, TB 단위를 변환합니다',
    category: 'number',
    icon: 'HardDrive',
  },

  // Developer Category Extensions (8)
  {
    slug: 'sql-formatter',
    name: 'SQL 포매터',
    description: 'SQL 쿼리를 자동으로 정렬합니다',
    category: 'developer',
    icon: 'Database',
  },
  {
    slug: 'yaml-json-converter',
    name: 'YAML/JSON 변환기',
    description: 'YAML과 JSON을 실시간으로 양방향 변환합니다',
    category: 'developer',
    icon: 'FileJson',
  },
  {
    slug: 'xml-formatter',
    name: 'XML 포매터',
    description: 'XML을 정렬하고 유효성을 검사합니다',
    category: 'developer',
    icon: 'FileCode2',
  },
  {
    slug: 'csv-viewer',
    name: 'CSV 뷰어/변환기',
    description: 'CSV를 테이블로 표시하고 JSON으로 변환합니다',
    category: 'developer',
    icon: 'Table',
  },
  {
    slug: 'cron-parser',
    name: 'Cron 표현식 파서',
    description: 'Cron 표현식을 해석하고 실행 시간을 표시합니다',
    category: 'developer',
    icon: 'CalendarClock',
  },
  {
    slug: 'css-gradient',
    name: 'CSS 그라디언트 생성기',
    description: 'CSS 그라디언트를 시각적으로 생성하고 코드를 제공합니다',
    category: 'developer',
    icon: 'Palette',
  },
  {
    slug: 'contrast-checker',
    name: '색상 대비 검사기',
    description: 'WCAG 2.1 기준 색상 대비율을 측정합니다',
    category: 'developer',
    icon: 'Eye',
  },
  {
    slug: 'code-minifier',
    name: '코드 미니파이어',
    description: 'HTML, CSS, JS 코드를 압축합니다',
    category: 'developer',
    icon: 'Minimize2',
  },

  // Web Category (4)
  {
    slug: 'http-status-codes',
    name: 'HTTP 상태 코드 레퍼런스',
    description: 'HTTP 상태 코드 목록과 설명을 제공합니다',
    category: 'web',
    icon: 'Globe',
  },
  {
    slug: 'mime-types',
    name: 'MIME 타입 레퍼런스',
    description: '파일 확장자별 MIME 타입을 검색합니다',
    category: 'web',
    icon: 'FileExtension',
  },
  {
    slug: 'meta-tag-generator',
    name: 'META 태그 생성기',
    description: 'SEO, Open Graph, Twitter Card 메타 태그를 생성합니다',
    category: 'web',
    icon: 'Tag',
  },
  {
    slug: 'url-parser',
    name: 'URL 파서/빌더',
    description: 'URL을 분해하고 편집하여 재조립합니다',
    category: 'web',
    icon: 'Link2',
  },

  // Design Category Extension (1)
  {
    slug: 'color-palette',
    name: '이미지 색상 팔레트 추출기',
    description: '이미지에서 대표 색상을 추출하여 HEX/RGB 값을 표시합니다',
    category: 'design',
    icon: 'Droplet',
  },

  // Utility Category Extension (1)
  {
    slug: 'lotto-generator',
    name: '로또번호 생성기',
    description: '로또 번호 6개를 랜덤으로 생성합니다',
    category: 'utility',
    icon: 'Ticket',
  },
]

export function getToolBySlug(slug: string): Tool | undefined {
  return TOOLS_REGISTRY.find((tool) => tool.slug === slug)
}

export function getToolsByCategory(category: Tool['category']): Tool[] {
  return TOOLS_REGISTRY.filter((tool) => tool.category === category)
}

/**
 * 도구 검색 및 카테고리 필터 함수
 * @param tools - 검색 대상 도구 목록
 * @param query - 검색어 (이름, 설명, 슬러그 대상)
 * @param category - 카테고리 필터 ('all' 이면 전체)
 *
 * @MX:ANCHOR - 도구 목록 페이지와 홈페이지에서 공통으로 사용
 * @MX:REASON - 검색/필터 로직 단일 소스, 변경 시 양쪽 영향
 */
export function filterTools(
  tools: Tool[],
  query: string,
  category: Tool['category'] | 'all'
): Tool[] {
  const normalizedQuery = query.toLowerCase().trim()

  return tools.filter((tool) => {
    // 카테고리 필터
    const matchesCategory = category === 'all' || tool.category === category

    // 검색어 필터 (이름, 설명, 슬러그)
    const matchesQuery =
      normalizedQuery === '' ||
      tool.name.toLowerCase().includes(normalizedQuery) ||
      tool.description.toLowerCase().includes(normalizedQuery) ||
      tool.slug.toLowerCase().includes(normalizedQuery)

    return matchesCategory && matchesQuery
  })
}
