/**
 * 문자 이스케이프
 *
 * @MX:NOTE - HTML, JavaScript, SQL 이스케이프/언이스케이프
 * @MX:ANCHOR - SPEC-TOOLS-002: 문자 이스케이프 기능
 * @MX:REASON - 다양한 형식의 문자 이스케이프 변환 필요
 */

/**
 * HTML 특수 문자를 이스케이프합니다
 *
 * @param str - 이스케이프할 문자열
 * @returns HTML 이스케이프된 문자열
 */
export const escapeHTML = (str: string): string => {
  if (!str) return ''

  const entityMap: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  }

  return str.replace(/[&<>"']/g, (char) => entityMap[char] || char)
}

/**
 * HTML 엔티티를 언이스케이프합니다
 *
 * @param str - 언이스케이프할 문자열
 * @returns 언이스케이프된 문자열
 */
export const unescapeHTML = (str: string): string => {
  if (!str) return ''

  const entityMap: Record<string, string> = {
    '&amp;': '&',
    '&lt;': '<',
    '&gt;': '>',
    '&quot;': '"',
    '&#39;': "'",
  }

  return str.replace(/&(amp|lt|gt|quot|#39);/g, (entity) => entityMap[entity] || entity)
}

/**
 * JavaScript 특수 문자를 이스케이프합니다
 *
 * @param str - 이스케이프할 문자열
 * @returns JavaScript 이스케이프된 문자열
 */
export const escapeJavaScript = (str: string): string => {
  if (!str) return ''

  return str.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/"/g, '\\"').replace(/\n/g, '\\n')
}

/**
 * JavaScript 이스케이프된 문자열을 언이스케이프합니다
 *
 * @param str - 언이스케이프할 문자열
 * @returns 언이스케이프된 문자열
 */
export const unescapeJavaScript = (str: string): string => {
  if (!str) return ''

  return str
    .replace(/\\n/g, '\n')
    .replace(/\\"/g, '"')
    .replace(/\\'/g, "'")
    .replace(/\\\\/g, '\\')
}

/**
 * SQL 특수 문자를 이스케이프합니다 (단일 인용문자 두 번)
 *
 * @param str - 이스케이프할 문자열
 * @returns SQL 이스케이프된 문자열
 */
export const escapeSQL = (str: string): string => {
  if (!str) return ''

  return str.replace(/'/g, "''")
}

/**
 * SQL 이스케이프된 문자열을 언이스케이프합니다
 *
 * @param str - 언이스케이프할 문자열
 * @returns 언이스케이프된 문자열
 */
export const unescapeSQL = (str: string): string => {
  if (!str) return ''

  return str.replace(/''/g, "'")
}
