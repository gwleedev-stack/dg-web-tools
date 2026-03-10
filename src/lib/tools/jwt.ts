/**
 * JWT 디코더 도구
 *
 * @MX:NOTE - 순수 클라이언트 사이드 JWT 디코딩, 서명 검증 없음 (보안 목적 아님)
 * @MX:ANCHOR - REQ-TOOL-007: JWT 토큰 디코딩 기능 제공
 * @MX:REASON - JWT 페이로드 내용 확인 도구 (서명 검증은 서버에서 수행해야 함)
 */

export interface JwtDecoded {
  header: Record<string, unknown>
  payload: Record<string, unknown>
  signature?: string
  error?: string
}

export type ExpirationStatus = 'valid' | 'expired' | 'no-expiry'

/**
 * base64url 문자열을 JSON으로 디코딩한다
 *
 * @param base64url - base64url 인코딩된 문자열
 * @returns 파싱된 JSON 객체
 */
function decodeBase64Url(base64url: string): Record<string, unknown> {
  // base64url -> base64 변환: - -> +, _ -> /
  const base64 = base64url.replace(/-/g, '+').replace(/_/g, '/')

  // 패딩 추가
  const padded = base64.padEnd(base64.length + (4 - (base64.length % 4)) % 4, '=')

  // base64 디코딩 후 JSON 파싱
  const decoded = atob(padded)
  return JSON.parse(decoded) as Record<string, unknown>
}

/**
 * JWT 토큰을 디코딩한다
 *
 * @param token - JWT 토큰 문자열
 * @returns 디코딩된 JWT 객체 (header, payload, signature)
 */
export const decodeJwt = (token: string): JwtDecoded => {
  try {
    const parts = token.split('.')

    // JWT는 정확히 3개 파트로 구성됨
    if (parts.length !== 3) {
      return { header: {}, payload: {}, error: '유효하지 않은 JWT 형식: 3개 파트가 필요합니다' }
    }

    const [headerPart, payloadPart, signaturePart] = parts

    // header 디코딩
    let header: Record<string, unknown>
    try {
      header = decodeBase64Url(headerPart)
    } catch {
      return { header: {}, payload: {}, error: 'JWT 헤더 디코딩 실패' }
    }

    // payload 디코딩
    let payload: Record<string, unknown>
    try {
      payload = decodeBase64Url(payloadPart)
    } catch {
      return { header: {}, payload: {}, error: 'JWT 페이로드 디코딩 실패' }
    }

    return {
      header,
      payload,
      signature: signaturePart,
    }
  } catch {
    return { header: {}, payload: {}, error: 'JWT 디코딩 중 오류 발생' }
  }
}

/**
 * JWT exp 클레임으로 만료 상태를 확인한다
 *
 * @param exp - UNIX 타임스탬프 (초 단위), undefined인 경우 만료 없음
 * @returns 만료 상태
 */
export const getExpirationStatus = (exp: number | undefined): ExpirationStatus => {
  if (exp === undefined) {
    return 'no-expiry'
  }

  const now = Math.floor(Date.now() / 1000)

  if (exp <= now) {
    return 'expired'
  }

  return 'valid'
}
