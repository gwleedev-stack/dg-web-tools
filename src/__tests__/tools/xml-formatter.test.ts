/**
 * XML Formatter - 순수 함수 단위 테스트
 */
import { describe, it, expect } from 'vitest'
import {
  formatXml,
  minifyXml,
  validateXml,
} from '@/lib/tools/xml-formatter'

describe('validateXml', () => {
  it('유효한 XML을 검증한다', () => {
    const result = validateXml('<root><child>value</child></root>')
    expect(result.valid).toBe(true)
    expect(result.error).toBeUndefined()
  })

  it('속성이 있는 XML을 검증한다', () => {
    const result = validateXml('<root id="1"><child name="test">value</child></root>')
    expect(result.valid).toBe(true)
  })

  it('XML 선언문이 있는 XML을 검증한다', () => {
    const result = validateXml('<?xml version="1.0" encoding="UTF-8"?><root/>')
    expect(result.valid).toBe(true)
  })

  it('닫히지 않은 태그를 유효하지 않음으로 검증한다', () => {
    const result = validateXml('<root><child>value</root>')
    expect(result.valid).toBe(false)
    expect(result.error).toBeTruthy()
  })

  it('빈 입력에 유효하지 않음을 반환한다', () => {
    const result = validateXml('')
    expect(result.valid).toBe(false)
  })
})

describe('formatXml', () => {
  it('간단한 XML을 포맷한다', () => {
    const input = '<root><child>value</child></root>'
    const result = formatXml(input)
    expect(result.error).toBeUndefined()
    expect(result.output).toContain('\n')
    expect(result.output).toContain('<root>')
    expect(result.output).toContain('<child>')
  })

  it('들여쓰기 크기를 지정할 수 있다', () => {
    const input = '<root><child>value</child></root>'
    const result = formatXml(input, 4)
    expect(result.error).toBeUndefined()
    expect(result.output).toContain('    <child>')
  })

  it('유효하지 않은 XML에 오류를 반환한다', () => {
    const result = formatXml('<root><unclosed>')
    expect(result.error).toBeTruthy()
  })

  it('빈 입력에 빈 결과를 반환한다', () => {
    const result = formatXml('')
    expect(result.output).toBe('')
    expect(result.error).toBeUndefined()
  })

  it('중첩된 XML을 포맷한다', () => {
    const input = '<a><b><c>deep</c></b></a>'
    const result = formatXml(input, 2)
    expect(result.error).toBeUndefined()
    expect(result.output).toContain('  <b>')
    expect(result.output).toContain('    <c>')
  })
})

describe('minifyXml', () => {
  it('XML에서 불필요한 공백을 제거한다', () => {
    const input = `<root>
  <child>value</child>
</root>`
    const result = minifyXml(input)
    expect(result.error).toBeUndefined()
    expect(result.output).not.toContain('\n')
    expect(result.output).toContain('<child>value</child>')
  })

  it('유효하지 않은 XML에 오류를 반환한다', () => {
    const result = minifyXml('<root><unclosed>')
    expect(result.error).toBeTruthy()
  })

  it('빈 입력에 빈 결과를 반환한다', () => {
    const result = minifyXml('')
    expect(result.output).toBe('')
  })
})
