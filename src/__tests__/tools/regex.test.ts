/**
 * RegEx 테스터 - 순수 함수 단위 테스트
 */
import { describe, it, expect } from 'vitest'
import {
  extractMatches,
  extractCaptureGroups,
  validateRegex,
} from '@/lib/tools/regex'

describe('validateRegex', () => {
  it('유효한 정규식을 검증한다', () => {
    const result = validateRegex('\\d+', '')
    expect(result.valid).toBe(true)
    expect(result.error).toBeUndefined()
  })

  it('잘못된 정규식에 오류를 반환한다', () => {
    const result = validateRegex('[invalid', '')
    expect(result.valid).toBe(false)
    expect(result.error).toBeTruthy()
  })

  it('빈 패턴을 유효하지 않은 것으로 처리한다', () => {
    const result = validateRegex('', '')
    expect(result.valid).toBe(false)
  })

  it('플래그가 있는 유효한 정규식을 검증한다', () => {
    const result = validateRegex('hello', 'gi')
    expect(result.valid).toBe(true)
  })
})

describe('extractMatches', () => {
  it('글로벌 플래그로 모든 매칭을 추출한다', () => {
    const result = extractMatches('\\d+', 'g', 'abc123def456')
    expect(result.matches).toEqual(['123', '456'])
    expect(result.count).toBe(2)
  })

  it('글로벌 플래그 없이 첫 번째 매칭만 반환한다', () => {
    const result = extractMatches('\\d+', '', 'abc123def456')
    expect(result.matches).toHaveLength(1)
    expect(result.matches[0]).toBe('123')
  })

  it('대소문자 무시 플래그를 적용한다', () => {
    const result = extractMatches('hello', 'gi', 'Hello World hello')
    expect(result.count).toBe(2)
  })

  it('매칭 없을 때 빈 배열을 반환한다', () => {
    const result = extractMatches('xyz', 'g', 'hello world')
    expect(result.matches).toEqual([])
    expect(result.count).toBe(0)
  })

  it('잘못된 정규식에 오류를 반환한다', () => {
    const result = extractMatches('[invalid', 'g', 'test')
    expect(result.error).toBeTruthy()
    expect(result.matches).toEqual([])
  })

  it('멀티라인 플래그를 적용한다', () => {
    const result = extractMatches('^\\w+', 'gm', 'hello\nworld')
    expect(result.count).toBe(2)
  })
})

describe('extractCaptureGroups', () => {
  it('캡처 그룹을 추출한다', () => {
    const result = extractCaptureGroups('(\\w+)@(\\w+)', 'g', 'user@example admin@test')
    expect(result.groups.length).toBeGreaterThan(0)
    expect(result.groups[0]).toContain('user')
    expect(result.groups[0]).toContain('example')
  })

  it('캡처 그룹 없을 때 빈 배열을 반환한다', () => {
    const result = extractCaptureGroups('\\d+', 'g', 'abc123')
    expect(result.groups).toEqual([])
  })

  it('잘못된 정규식에 오류를 반환한다', () => {
    const result = extractCaptureGroups('[invalid', 'g', 'test')
    expect(result.error).toBeTruthy()
  })
})
