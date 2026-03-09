/**
 * Tools registry - central source of truth for all available tools
 */
import type { Tool } from '@/types/tools'

export type { Tool }

export const TOOLS_REGISTRY: Tool[] = [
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
]

export function getToolBySlug(slug: string): Tool | undefined {
  return TOOLS_REGISTRY.find((tool) => tool.slug === slug)
}

export function getToolsByCategory(category: Tool['category']): Tool[] {
  return TOOLS_REGISTRY.filter((tool) => tool.category === category)
}
