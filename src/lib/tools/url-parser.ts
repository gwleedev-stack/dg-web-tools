/**
 * URL 파서/빌더
 *
 * @MX:NOTE - URL 파싱 및 빌딩, URL API 사용
 * @MX:ANCHOR - SPEC-TOOLS-002: URL 파서/빌더 기능
 * @MX:REASON - URL 구성 요소 분석 및 편집 필요
 */

/**
 * URL 구성 요소 타입
 */
export interface URLComponents {
  protocol: string
  hostname: string
  port: string
  pathname: string
  search: string
  hash: string
  searchParams: Record<string, string>
}

/**
 * URL을 구성 요소로 파싱합니다
 *
 * @param url - 파싱할 URL 문자열
 * @returns URL 구성 요소 객체
 */
export const parseURL = (url: string): URLComponents => {
  if (!url) {
    return {
      protocol: '',
      hostname: '',
      port: '',
      pathname: '',
      search: '',
      hash: '',
      searchParams: {},
    }
  }

  try {
    const parsed = new URL(url)

    // 쿼리 파라미터를 객체로 변환
    const searchParams: Record<string, string> = {}
    parsed.searchParams.forEach((value, key) => {
      searchParams[key] = value
    })

    return {
      protocol: parsed.protocol,
      hostname: parsed.hostname,
      port: parsed.port,
      pathname: parsed.pathname,
      search: parsed.search,
      hash: parsed.hash,
      searchParams,
    }
  } catch {
    // 유효하지 않은 URL인 경우 빈 값 반환
    return {
      protocol: '',
      hostname: '',
      port: '',
      pathname: '',
      search: '',
      hash: '',
      searchParams: {},
    }
  }
}

/**
 * URL 구성 요소로부터 URL을 빌드합니다
 *
 * @param components - URL 구성 요소 객체
 * @returns 빌드된 URL 문자열
 */
export const buildURL = (components: URLComponents): string => {
  if (!components.hostname) return ''

  const { protocol, hostname, port, pathname, search, hash, searchParams } = components

  // 프로토콜 처리
  const proto = protocol || 'https:'

  // 호스트 이름과 포트 조합
  const host = port ? `${hostname}:${port}` : hostname

  // 경로 처리
  const path = pathname || '/'

  // 쿼리 파라미터 처리 (search가 우선)
  let queryString = search
  if (!queryString && Object.keys(searchParams).length > 0) {
    queryString = '?' + new URLSearchParams(searchParams).toString()
  }

  // 해시 처리
  const hashValue = hash || ''

  // URL 조합
  return `${proto}//${host}${path}${queryString}${hashValue}`
}
