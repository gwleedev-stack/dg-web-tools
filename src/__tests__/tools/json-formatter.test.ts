/**
 * JSON Formatter - 순수 함수 단위 테스트
 */
import { describe, it, expect } from 'vitest'
import {
  formatJson,
  minifyJson,
  validateJson,
} from '@/lib/tools/json-formatter'

describe('validateJson', () => {
  it('유효한 JSON 객체를 검증한다', () => {
    const result = validateJson('{"name": "test", "value": 123}')
    expect(result.valid).toBe(true)
    expect(result.error).toBeUndefined()
  })

  it('유효한 JSON 배열을 검증한다', () => {
    const result = validateJson('[1, 2, 3]')
    expect(result.valid).toBe(true)
  })

  it('null 값을 유효한 JSON으로 검증한다', () => {
    const result = validateJson('null')
    expect(result.valid).toBe(true)
  })

  it('유효하지 않은 JSON에 오류를 반환한다', () => {
    const result = validateJson('{invalid}')
    expect(result.valid).toBe(false)
    expect(result.error).toBeTruthy()
  })

  it('빈 문자열에 오류를 반환한다', () => {
    const result = validateJson('')
    expect(result.valid).toBe(false)
  })

  it('중첩된 JSON 객체를 검증한다', () => {
    const result = validateJson('{"nested": {"key": [1, 2, 3]}}')
    expect(result.valid).toBe(true)
  })

  it('따옴표 누락 시 오류를 반환한다', () => {
    const result = validateJson('{name: "test"}')
    expect(result.valid).toBe(false)
  })
})

describe('formatJson', () => {
  it('2칸 들여쓰기로 JSON을 포맷한다', () => {
    const input = '{"a":1,"b":2}'
    const result = formatJson(input, 2)
    expect(result.output).toBe('{\n  "a": 1,\n  "b": 2\n}')
    expect(result.error).toBeUndefined()
  })

  it('4칸 들여쓰기로 JSON을 포맷한다', () => {
    const input = '{"a":1}'
    const result = formatJson(input, 4)
    expect(result.output).toBe('{\n    "a": 1\n}')
  })

  it('탭 들여쓰기로 JSON을 포맷한다', () => {
    const input = '{"a":1}'
    const result = formatJson(input, 'tab')
    expect(result.output).toBe('{\n\t"a": 1\n}')
  })

  it('유효하지 않은 JSON에 오류를 반환한다', () => {
    const result = formatJson('{invalid}', 2)
    expect(result.output).toBe('')
    expect(result.error).toBeTruthy()
  })

  it('JSON 배열을 포맷한다', () => {
    const input = '[1,2,3]'
    const result = formatJson(input, 2)
    expect(result.output).toBe('[\n  1,\n  2,\n  3\n]')
  })

  it('null을 포맷한다', () => {
    const result = formatJson('null', 2)
    expect(result.output).toBe('null')
  })
})

describe('minifyJson', () => {
  it('JSON을 최소화한다', () => {
    const input = '{\n  "a": 1,\n  "b": 2\n}'
    const result = minifyJson(input)
    expect(result.output).toBe('{"a":1,"b":2}')
    expect(result.error).toBeUndefined()
  })

  it('유효하지 않은 JSON에 오류를 반환한다', () => {
    const result = minifyJson('{invalid}')
    expect(result.output).toBe('')
    expect(result.error).toBeTruthy()
  })

  it('이미 최소화된 JSON을 그대로 반환한다', () => {
    const input = '{"a":1}'
    const result = minifyJson(input)
    expect(result.output).toBe('{"a":1}')
  })

  it('배열을 최소화한다', () => {
    const input = '[\n  1,\n  2,\n  3\n]'
    const result = minifyJson(input)
    expect(result.output).toBe('[1,2,3]')
  })
})
