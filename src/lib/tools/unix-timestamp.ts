/**
 * Unix 타임스탬프 변환기
 *
 * @MX:NOTE - Unix 타임스탬프와 날짜/시간 양방향 변환
 * @MX:ANCHOR - SPEC-TOOLS-002: Unix 타임스탬프 변환기 기능
 * @MX:REASON - 타임스탬프와 날짜/시간 간 변환 필요
 */

/**
 * Unix 타임스탬프를 ISO 8601 날짜/시간 문자열로 변환합니다
 *
 * @param timestamp - Unix 타임스탬프 (초 단위)
 * @returns ISO 8601 형식의 날짜/시간 문자열
 */
export const timestampToDateTime = (timestamp: number | string): string => {
  if (!timestamp && timestamp !== 0) return ''

  const ts = typeof timestamp === 'string' ? parseInt(timestamp, 10) : timestamp

  if (isNaN(ts)) return ''

  const date = new Date(ts * 1000) // 초를 밀리초로 변환
  return date.toISOString()
}

/**
 * ISO 8601 날짜/시간 문자열을 Unix 타임스탬프로 변환합니다
 *
 * @param dateTime - ISO 8601 형식의 날짜/시간 문자열
 * @returns Unix 타임스탬프 (초 단위)
 */
export const dateTimeToTimestamp = (dateTime: string): number | string => {
  if (!dateTime) return ''

  try {
    const date = new Date(dateTime)
    const timestamp = Math.floor(date.getTime() / 1000) // 밀리초를 초로 변환
    return timestamp
  } catch {
    return 'NaN'
  }
}

/**
 * 현재 Unix 타임스탬프를 반환합니다
 *
 * @returns 현재 Unix 타임스탬프 (초 단위)
 */
export const getCurrentTimestamp = (): number => {
  return Math.floor(Date.now() / 1000)
}
