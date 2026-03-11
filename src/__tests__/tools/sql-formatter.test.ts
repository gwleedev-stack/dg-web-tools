/**
 * SQL Formatter - 순수 함수 단위 테스트
 */
import { describe, it, expect } from 'vitest'
import {
  formatSql,
  type SqlDialect,
} from '@/lib/tools/sql-formatter'

describe('formatSql', () => {
  it('기본 SELECT 문을 포맷한다', () => {
    const input = 'select id,name from users where id=1'
    const result = formatSql(input, 'sql')
    expect(result.error).toBeUndefined()
    expect(result.output).toContain('SELECT')
    expect(result.output).toContain('FROM')
  })

  it('빈 입력에 빈 결과를 반환한다', () => {
    const result = formatSql('', 'sql')
    expect(result.output).toBe('')
    expect(result.error).toBeUndefined()
  })

  it('mysql 방언으로 포맷한다', () => {
    const input = 'select * from users'
    const result = formatSql(input, 'mysql')
    expect(result.error).toBeUndefined()
    expect(result.output).toContain('SELECT')
  })

  it('postgresql 방언으로 포맷한다', () => {
    const input = 'select id from users limit 10'
    const result = formatSql(input, 'postgresql')
    expect(result.error).toBeUndefined()
    expect(result.output).toContain('SELECT')
  })

  it('bigquery 방언으로 포맷한다', () => {
    const input = 'select id from users'
    const result = formatSql(input, 'bigquery')
    expect(result.error).toBeUndefined()
    expect(result.output).toContain('SELECT')
  })

  it('복잡한 JOIN 쿼리를 포맷한다', () => {
    const input = 'select u.id,u.name,o.total from users u inner join orders o on u.id=o.user_id where o.total>100'
    const result = formatSql(input, 'sql')
    expect(result.error).toBeUndefined()
    expect(result.output.length).toBeGreaterThan(input.length)
  })

  it('공백만 있는 입력에 빈 결과를 반환한다', () => {
    const result = formatSql('   ', 'sql')
    expect(result.output).toBe('')
  })
})
