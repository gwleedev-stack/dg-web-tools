/**
 * 코드 포매터 - 순수 함수 단위 테스트
 */
import { describe, it, expect } from 'vitest'
import { formatCode } from '@/lib/tools/formatter'

describe('formatCode', () => {
  it('JSON을 포맷한다', async () => {
    const result = await formatCode('{"a":1,"b":2}', 'json', 2)
    expect(result.output).toContain('"a"')
    expect(result.output).toContain('"b"')
    expect(result.error).toBeUndefined()
  })

  it('잘못된 JSON 포맷 시 오류를 반환한다', async () => {
    const result = await formatCode('{invalid json}', 'json', 2)
    expect(result.error).toBeTruthy()
    expect(result.output).toBe('')
  })

  it('빈 문자열을 처리한다', async () => {
    const result = await formatCode('', 'json', 2)
    expect(result.output).toBe('')
    expect(result.error).toBeUndefined()
  })

  it('JavaScript 코드를 포맷한다', async () => {
    const input = 'const x=1;const y=2;'
    const result = await formatCode(input, 'javascript', 2)
    expect(result.output).toContain('const x')
    expect(result.error).toBeUndefined()
  }, 10000)

  it('잘못된 JavaScript 포맷 시 오류를 반환한다', async () => {
    const result = await formatCode('function(', 'javascript', 2)
    expect(result.error).toBeTruthy()
  }, 10000)
})
