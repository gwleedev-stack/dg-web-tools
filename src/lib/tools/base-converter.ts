/**
 * 진법 변환기
 *
 * @MX:NOTE - 2, 8, 10, 16진수 변환
 * @MX:ANCHOR - SPEC-TOOLS-002: 진법 변환기 기능
 * @MX:REASON - 다양한 진수 간 변환 필요
 */

/**
 * 숫자를 한 진법에서 다른 진법으로 변환합니다
 *
 * @param value - 변환할 값
 * @param fromBase - 원본 진법 (2, 8, 10, 16)
 * @param toBase - 변환할 진법 (2, 8, 10, 16)
 * @returns 변환된 값
 */
export const convertBase = (
  value: string,
  fromBase: number,
  toBase: number
): string => {
  if (!value) return ''

  try {
    const decimal = parseInt(value, fromBase)
    if (isNaN(decimal)) return 'NaN'
    return decimal.toString(toBase)
  } catch {
    return 'NaN'
  }
}
