/**
 * 코드 Diff 비교 - 순수 함수 단위 테스트
 */
import { describe, it, expect } from 'vitest'
import { computeDiff, getDiffStats } from '@/lib/tools/diff'

describe('computeDiff', () => {
  it('두 텍스트의 차이를 반환한다', () => {
    const result = computeDiff('line1\nline2', 'line1\nline3')
    expect(result.parts).toBeDefined()
    expect(result.parts.length).toBeGreaterThan(0)
  })

  it('동일한 텍스트에서 변경 없음을 반환한다', () => {
    const result = computeDiff('same text', 'same text')
    const hasChanges = result.parts.some((p) => p.added || p.removed)
    expect(hasChanges).toBe(false)
  })

  it('빈 입력을 처리한다', () => {
    const result = computeDiff('', '')
    expect(result.parts).toBeDefined()
  })

  it('추가된 라인을 감지한다', () => {
    const result = computeDiff('line1', 'line1\nline2')
    const hasAdded = result.parts.some((p) => p.added)
    expect(hasAdded).toBe(true)
  })

  it('삭제된 라인을 감지한다', () => {
    const result = computeDiff('line1\nline2', 'line1')
    const hasRemoved = result.parts.some((p) => p.removed)
    expect(hasRemoved).toBe(true)
  })
})

describe('getDiffStats', () => {
  it('추가/삭제 라인 수를 반환한다', () => {
    const result = computeDiff('old line\n', 'new line\n')
    const stats = getDiffStats(result.parts)
    expect(stats.added).toBeGreaterThanOrEqual(0)
    expect(stats.removed).toBeGreaterThanOrEqual(0)
  })

  it('동일 텍스트에서 0,0을 반환한다', () => {
    const result = computeDiff('same', 'same')
    const stats = getDiffStats(result.parts)
    expect(stats.added).toBe(0)
    expect(stats.removed).toBe(0)
  })

  it('완전히 다른 텍스트에서 통계를 반환한다', () => {
    const result = computeDiff('aaa\nbbb\n', 'ccc\nddd\n')
    const stats = getDiffStats(result.parts)
    expect(stats.added).toBeGreaterThan(0)
    expect(stats.removed).toBeGreaterThan(0)
  })
})
