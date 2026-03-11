/**
 * CSV 뷰어 도구
 *
 * @MX:NOTE - papaparse 패키지를 사용하여 CSV 파싱
 * @MX:ANCHOR - REQ-TOOL-CSV-001: CSV 파싱 및 테이블 표시 기능 제공
 * @MX:REASON - 다양한 CSV 형식 지원 필요 (다른 구분자, 따옴표 처리 등)
 */
import Papa from 'papaparse'

export interface CsvParseOptions {
  header?: boolean
  delimiter?: string
}

export interface CsvParseResult {
  headers: string[]
  rows: string[][]
  rowCount: number
  columnCount: number
  error?: string
}

/**
 * CSV 문자열을 파싱합니다
 *
 * @param input - 파싱할 CSV 문자열
 * @param options - 파싱 옵션
 * @returns 파싱된 결과
 */
export const parseCsv = (input: string, options: CsvParseOptions = {}): CsvParseResult => {
  const emptyResult: CsvParseResult = {
    headers: [],
    rows: [],
    rowCount: 0,
    columnCount: 0,
  }

  if (!input || input.trim().length === 0) {
    return emptyResult
  }

  const { header = true, delimiter = ',' } = options

  try {
    const result = Papa.parse<string[]>(input, {
      header: false,
      delimiter,
      skipEmptyLines: true,
    })

    if (result.errors && result.errors.length > 0) {
      const criticalErrors = result.errors.filter((e: Papa.ParseError) => e.type === 'Delimiter' || e.type === 'Quotes')
      if (criticalErrors.length > 0) {
        return { ...emptyResult, error: `CSV 파싱 오류: ${criticalErrors[0].message}` }
      }
    }

    const rawData = result.data as string[][]

    if (rawData.length === 0) {
      return emptyResult
    }

    let headers: string[] = []
    let rows: string[][]

    if (header) {
      headers = rawData[0].map(h => String(h))
      rows = rawData.slice(1)
    } else {
      rows = rawData
    }

    const columnCount = headers.length > 0 ? headers.length : (rows[0]?.length ?? 0)

    return {
      headers,
      rows,
      rowCount: rows.length,
      columnCount,
    }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error)
    return { ...emptyResult, error: `CSV 파싱 실패: ${errorMessage}` }
  }
}
