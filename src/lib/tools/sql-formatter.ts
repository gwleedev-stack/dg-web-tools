/**
 * SQL 포매터 도구
 *
 * @MX:NOTE - sql-formatter 패키지를 사용하여 SQL 구문 포맷팅
 * @MX:ANCHOR - REQ-TOOL-SQL-001: SQL 포맷팅 및 방언 선택 기능 제공
 * @MX:REASON - 여러 SQL 방언 지원 필요 (sql, mysql, postgresql, bigquery)
 */
import { formatDialect, sql, mysql, postgresql, bigquery } from 'sql-formatter'

// 지원되는 SQL 방언 타입
export type SqlDialect = 'sql' | 'mysql' | 'postgresql' | 'bigquery'

export interface SqlFormatResult {
  output: string
  error?: string
}

// sql-formatter 라이브러리의 방언 객체 매핑
const dialectObjectMap = {
  sql,
  mysql,
  postgresql,
  bigquery,
}

/**
 * SQL 문을 포맷합니다
 *
 * @param sqlInput - 포맷할 SQL 문자열
 * @param dialect - SQL 방언
 * @returns 포맷된 결과
 */
export const formatSql = (sqlInput: string, dialect: SqlDialect = 'sql'): SqlFormatResult => {
  if (!sqlInput || sqlInput.trim().length === 0) {
    return { output: '' }
  }

  try {
    const formatted = formatDialect(sqlInput, {
      dialect: dialectObjectMap[dialect],
      tabWidth: 2,
      keywordCase: 'upper',
    })
    return { output: formatted }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error)
    return { output: '', error: `SQL 포맷 실패: ${errorMessage}` }
  }
}
