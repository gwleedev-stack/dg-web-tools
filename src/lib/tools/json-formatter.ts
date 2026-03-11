/**
 * JSON 검증 및 포맷팅 도구
 *
 * @MX:NOTE - JSON 파싱 및 포맷팅에 JSON.stringify, JSON.parse 사용
 * @MX:ANCHOR - REQ-TOOL-004: JSON 검증 및 포맷팅 기능 제공
 * @MX:REASON - 여러 도구에서 JSON 검증 필요 (API 응답 등)
 */

export interface JsonValidationResult {
  valid: boolean
  error?: string
}

export interface JsonFormatResult {
  output: string
  error?: string
}

/**
 * JSON 유효성을 검증합니다
 *
 * @param json - 검증할 JSON 문자열
 * @returns 검증 결과
 */
export const validateJson = (json: string): JsonValidationResult => {
  try {
    // 빈 문자열 처리
    if (!json || json.trim().length === 0) {
      return { valid: false, error: 'JSON이 비어있습니다' }
    }

    // JSON 파싱
    JSON.parse(json)

    return { valid: true }
  } catch (error) {
    // 파싱 오류 처리
    const errorMessage = error instanceof Error ? error.message : String(error)
    return { valid: false, error: `유효하지 않은 JSON: ${errorMessage}` }
  }
}

/**
 * JSON을 포맷팅합니다
 *
 * @param json - 포맷팅할 JSON 문자열
 * @param indent - 들여쓰기 크기 또는 'tab'
 * @returns 포맷팅된 결과
 */
export const formatJson = (
  json: string,
  indent: number | 'tab' = 2
): JsonFormatResult => {
  try {
    // 빈 문자열 처리
    if (!json || json.trim().length === 0) {
      return { output: '' }
    }

    // JSON 파싱
    const parsed = JSON.parse(json)

    // 들여쓰기 설정
    const indentValue = indent === 'tab' ? '\t' : ' '.repeat(indent)

    // 포맷팅
    const formatted = JSON.stringify(parsed, null, indentValue)

    return { output: formatted }
  } catch (error) {
    // 포맷팅 오류 처리
    const errorMessage = error instanceof Error ? error.message : String(error)
    return { output: '', error: `포맷팅 실패: ${errorMessage}` }
  }
}

/**
 * JSON을 최소화합니다 (공백 제거)
 *
 * @param json - 최소화할 JSON 문자열
 * @returns 최소화된 결과
 */
export const minifyJson = (json: string): JsonFormatResult => {
  try {
    // 빈 문자열 처리
    if (!json || json.trim().length === 0) {
      return { output: '' }
    }

    // JSON 파싱 (먼저 유효성 검증)
    const parsed = JSON.parse(json)

    // 최소화 (공백 없이 문자열화)
    const minified = JSON.stringify(parsed)

    // 이미 최소화된지 확인
    const trimmed = json.trim()
    const isAlreadyMinified =
      !trimmed.includes('\n') && !trimmed.includes(' ') && !trimmed.includes('\t')

    if (isAlreadyMinified) {
      return { output: trimmed }
    }

    return { output: minified }
  } catch (error) {
    // 최소화 오류 처리
    const errorMessage = error instanceof Error ? error.message : String(error)
    return { output: '', error: `최소화 실패: ${errorMessage}` }
  }
}
