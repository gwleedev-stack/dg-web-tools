/**
 * 인코더/디코더 도구
 *
 * @MX:NOTE - 브라우저 네이티브 API 사용 (btoa, atob, encodeURIComponent, decodeURIComponent)
 * @MX:ANCHOR - REQ-TOOL-005: 인코더/디코더 기능 제공
 * @MX:REASON - 여러 데이터 형식 변환 필요 (URL, Base64, HTML 엔티티)
 */

/**
 * 문자열을 Base64로 인코딩합니다
 *
 * @param s - 인코딩할 문자열
 * @returns Base64 인코딩된 문자열
 */
export const base64Encode = (s: string): string => {
  // 빈 문자열 처리
  if (!s || s.length === 0) {
    return ''
  }

  // UTF-8 지원을 위해 TextEncoder 사용
  const encoder = new TextEncoder()
  const uint8Array = encoder.encode(s)

  // Uint8Array를 바이너리 문자열로 변환
  let binary = ''
  for (let i = 0; i < uint8Array.length; i++) {
    binary += String.fromCharCode(uint8Array[i])
  }

  // Base64 인코딩
  return btoa(binary)
}

/**
 * Base64 문자열을 디코딩합니다
 *
 * @param s - 디코딩할 Base64 문자열
 * @returns 디코딩된 문자열
 */
export const base64Decode = (s: string): string => {
  // 빈 문자열 처리
  if (!s || s.length === 0) {
    return ''
  }

  try {
    // Base64를 바이너리로 디코딩
    const binary = atob(s)

    // 바이너리를 Uint8Array로 변환
    const uint8Array = new Uint8Array(binary.length)
    for (let i = 0; i < binary.length; i++) {
      uint8Array[i] = binary.charCodeAt(i)
    }

    // UTF-8 디코딩
    const decoder = new TextDecoder()
    return decoder.decode(uint8Array)
  } catch {
    // 잘못된 Base64는 빈 문자열 반환
    return ''
  }
}

/**
 * 문자열을 URL 인코딩합니다
 *
 * @param s - 인코딩할 문자열
 * @returns URL 인코딩된 문자열
 */
export const urlEncode = (s: string): string => {
  // 빈 문자열 처리
  if (!s || s.length === 0) {
    return ''
  }

  return encodeURIComponent(s)
}

/**
 * URL 인코딩된 문자열을 디코딩합니다
 *
 * @param s - 디코딩할 문자열
 * @returns 디코딩된 문자열
 */
export const urlDecode = (s: string): string => {
  // 빈 문자열 처리
  if (!s || s.length === 0) {
    return ''
  }

  try {
    return decodeURIComponent(s)
  } catch {
    // 잘못된 URL 인코딩은 빈 문자열 반환
    return ''
  }
}

/**
 * HTML 엔티티를 인코딩합니다
 *
 * @param s - 인코딩할 문자열
 * @returns HTML 엔티티 인코딩된 문자열
 */
export const htmlEntitiesEncode = (s: string): string => {
  // 빈 문자열 처리
  if (!s || s.length === 0) {
    return ''
  }

  // HTML 엔티티 맵
  const entityMap: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  }

  // 각 특수 문자를 엔티티로 변환
  return s.replace(/[&<>"'/]/g, (char) => entityMap[char] || char)
}

/**
 * HTML 엔티티를 디코딩합니다
 *
 * @param s - 디코딩할 문자열
 * @returns 디코딩된 문자열
 */
export const htmlEntitiesDecode = (s: string): string => {
  // 빈 문자열 처리
  if (!s || s.length === 0) {
    return ''
  }

  try {
    // HTML 엔티티 맵
    const entityMap: Record<string, string> = {
      '&amp;': '&',
      '&lt;': '<',
      '&gt;': '>',
      '&quot;': '"',
      '&#39;': "'",
      '&#x2F;': '/',
    }

    // 각 엔티티를 해당 문자로 변환
    return s.replace(/&(?:amp|lt|gt|quot|#39|#x2F);/g, (entity) => entityMap[entity] || entity)
  } catch {
    // 에러 발생 시 원래 문자열 반환
    return s
  }
}
