/**
 * CSV Viewer - 순수 함수 단위 테스트
 */
import { describe, it, expect } from 'vitest'
import {
  parseCsv,
  type CsvParseResult,
} from '@/lib/tools/csv-viewer'

describe('parseCsv', () => {
  it('기본 CSV를 파싱한다', () => {
    const input = 'name,age,city\nJohn,30,Seoul\nAlice,25,Busan'
    const result: CsvParseResult = parseCsv(input)
    expect(result.error).toBeUndefined()
    expect(result.headers).toEqual(['name', 'age', 'city'])
    expect(result.rows).toHaveLength(2)
    expect(result.rows[0]).toEqual(['John', '30', 'Seoul'])
  })

  it('헤더가 없는 CSV를 파싱한다', () => {
    const input = 'John,30,Seoul\nAlice,25,Busan'
    const result = parseCsv(input, { header: false })
    expect(result.error).toBeUndefined()
    expect(result.headers).toHaveLength(0)
    expect(result.rows).toHaveLength(2)
  })

  it('따옴표로 묶인 필드를 올바르게 파싱한다', () => {
    const input = 'name,bio\nJohn,"Hello, World"\nAlice,"Line 1\nLine 2"'
    const result = parseCsv(input)
    expect(result.error).toBeUndefined()
    expect(result.rows[0][1]).toBe('Hello, World')
  })

  it('빈 입력에 빈 결과를 반환한다', () => {
    const result = parseCsv('')
    expect(result.rows).toHaveLength(0)
    expect(result.headers).toHaveLength(0)
    expect(result.error).toBeUndefined()
  })

  it('행 수와 열 수를 올바르게 계산한다', () => {
    const input = 'a,b,c\n1,2,3\n4,5,6\n7,8,9'
    const result = parseCsv(input)
    expect(result.rowCount).toBe(3)
    expect(result.columnCount).toBe(3)
  })

  it('세미콜론 구분자를 지원한다', () => {
    const input = 'name;age\nJohn;30'
    const result = parseCsv(input, { delimiter: ';' })
    expect(result.error).toBeUndefined()
    expect(result.headers).toEqual(['name', 'age'])
    expect(result.rows[0]).toEqual(['John', '30'])
  })

  it('공백만 있는 입력에 빈 결과를 반환한다', () => {
    const result = parseCsv('   ')
    expect(result.rows).toHaveLength(0)
  })
})
