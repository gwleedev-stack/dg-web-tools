/**
 * Tools search and filter utility tests
 * 도구 검색 및 카테고리 필터 순수 함수 테스트
 */
import { describe, it, expect } from 'vitest'
import { filterTools } from '@/lib/tools'
import type { Tool } from '@/types/tools'

const mockTools: Tool[] = [
  {
    slug: 'json',
    name: 'JSON 포매터',
    description: 'JSON을 정렬하고 유효성을 검사합니다',
    category: 'developer',
    icon: 'Braces',
  },
  {
    slug: 'hash',
    name: '해시 생성기',
    description: 'MD5, SHA-256, bcrypt 등 해시를 생성합니다',
    category: 'developer',
    icon: 'Lock',
  },
  {
    slug: 'case-converter',
    name: '대소문자 변환',
    description: '텍스트를 다양한 케이스로 변환합니다',
    category: 'text',
    icon: 'Type',
  },
  {
    slug: 'lotto',
    name: '로또 번호 생성기',
    description: '랜덤 로또 번호를 생성합니다',
    category: 'number',
    icon: 'Dices',
  },
]

describe('filterTools', () => {
  it('쿼리와 카테고리가 없으면 전체 도구를 반환한다', () => {
    const result = filterTools(mockTools, '', 'all')
    expect(result).toHaveLength(4)
  })

  it('카테고리로 필터링한다', () => {
    const result = filterTools(mockTools, '', 'developer')
    expect(result).toHaveLength(2)
    expect(result.every((t) => t.category === 'developer')).toBe(true)
  })

  it('"all" 카테고리는 전체를 반환한다', () => {
    const result = filterTools(mockTools, '', 'all')
    expect(result).toHaveLength(4)
  })

  it('도구 이름으로 검색한다', () => {
    const result = filterTools(mockTools, 'JSON', 'all')
    expect(result).toHaveLength(1)
    expect(result[0].slug).toBe('json')
  })

  it('도구 설명으로 검색한다', () => {
    const result = filterTools(mockTools, '해시', 'all')
    expect(result).toHaveLength(1)
    expect(result[0].slug).toBe('hash')
  })

  it('검색은 대소문자를 구분하지 않는다', () => {
    const result = filterTools(mockTools, 'json', 'all')
    expect(result).toHaveLength(1)
    expect(result[0].slug).toBe('json')
  })

  it('검색과 카테고리를 동시에 필터링한다', () => {
    const result = filterTools(mockTools, '생성기', 'developer')
    expect(result).toHaveLength(1)
    expect(result[0].slug).toBe('hash')
  })

  it('검색 결과가 없으면 빈 배열을 반환한다', () => {
    const result = filterTools(mockTools, '존재하지않는도구', 'all')
    expect(result).toHaveLength(0)
  })

  it('카테고리와 검색 결과가 모두 없으면 빈 배열을 반환한다', () => {
    const result = filterTools(mockTools, 'json', 'text')
    expect(result).toHaveLength(0)
  })

  it('슬러그로도 검색이 된다', () => {
    const result = filterTools(mockTools, 'case-converter', 'all')
    expect(result).toHaveLength(1)
    expect(result[0].slug).toBe('case-converter')
  })
})
