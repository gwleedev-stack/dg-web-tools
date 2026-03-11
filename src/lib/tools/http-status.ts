/**
 * HTTP 상태코드 레퍼런스
 *
 * @MX:NOTE - HTTP 상태코드 데이터 및 검색 기능
 * @MX:ANCHOR - SPEC-TOOLS-002: HTTP 상태코드 레퍼런스
 * @MX:REASON - 상태코드 데이터 정확성 및 검색 기능 제공
 */

/**
 * HTTP 상태코드 타입
 */
export interface HttpStatus {
  code: number
  name: string
  description: string
  category: '1xx' | '2xx' | '3xx' | '4xx' | '5xx'
}

/**
 * HTTP 상태코드 데이터
 */
const HTTP_STATUSES: HttpStatus[] = [
  // 1xx - Informational
  {
    code: 100,
    name: 'Continue',
    description: '클라이언트가 요청의 일부를 보내고 서버의 응답을 기다릴 때 사용합니다. 서버는 계속 진행하라는 신호를 보냅니다.',
    category: '1xx',
  },
  {
    code: 101,
    name: 'Switching Protocols',
    description: '서버가 클라이언트 요청에 따라 프로토콜을 변경합니다. 예: HTTP에서 WebSocket으로 업그레이드.',
    category: '1xx',
  },
  {
    code: 102,
    name: 'Processing',
    description: '서버가 요청을 수신하고 처리 중이지만 아직 응답을 제공하지 못하는 상태입니다.',
    category: '1xx',
  },
  {
    code: 103,
    name: 'Early Hints',
    description: '최종 응답이 준비되기 전에 Link 헤더를 포함하는 예비 응답으로, 리소스를 미리 로드할 수 있게 합니다.',
    category: '1xx',
  },

  // 2xx - Success
  {
    code: 200,
    name: 'OK',
    description: '요청이 성공적으로 처리되었습니다. GET 요청에서 리소스를 반환하거나, POST 요청에서 처리 결과를 반환합니다.',
    category: '2xx',
  },
  {
    code: 201,
    name: 'Created',
    description: '요청이 성공적으로 처리되어 새 리소스가 생성되었습니다. POST 또는 PUT 요청 후 주로 사용됩니다.',
    category: '2xx',
  },
  {
    code: 202,
    name: 'Accepted',
    description: '요청이 수신되었지만 아직 처리가 완료되지 않았습니다. 비동기 처리에 주로 사용됩니다.',
    category: '2xx',
  },
  {
    code: 204,
    name: 'No Content',
    description: '요청이 성공적으로 처리되었지만 반환할 콘텐츠가 없습니다. DELETE 요청 후 주로 사용됩니다.',
    category: '2xx',
  },
  {
    code: 206,
    name: 'Partial Content',
    description: '클라이언트가 Range 헤더로 요청한 부분적인 콘텐츠를 반환합니다. 파일 다운로드 재개에 사용됩니다.',
    category: '2xx',
  },

  // 3xx - Redirection
  {
    code: 301,
    name: 'Moved Permanently',
    description: '요청한 리소스가 영구적으로 새 URL로 이동했습니다. 브라우저는 새 URL을 캐싱합니다.',
    category: '3xx',
  },
  {
    code: 302,
    name: 'Found',
    description: '요청한 리소스가 임시로 다른 URL에 있습니다. 임시 리다이렉션에 사용됩니다.',
    category: '3xx',
  },
  {
    code: 303,
    name: 'See Other',
    description: 'POST 요청 후 GET 방식으로 다른 URL로 리다이렉션합니다. PRG 패턴에 사용됩니다.',
    category: '3xx',
  },
  {
    code: 304,
    name: 'Not Modified',
    description: '클라이언트의 캐시된 버전이 최신 상태입니다. 서버는 콘텐츠를 전송하지 않습니다.',
    category: '3xx',
  },
  {
    code: 307,
    name: 'Temporary Redirect',
    description: '요청한 리소스가 임시로 다른 URL에 있으며, 동일한 HTTP 메서드를 사용하여 리다이렉션합니다.',
    category: '3xx',
  },
  {
    code: 308,
    name: 'Permanent Redirect',
    description: '요청한 리소스가 영구적으로 새 URL로 이동했으며, 동일한 HTTP 메서드를 사용하여 리다이렉션합니다.',
    category: '3xx',
  },

  // 4xx - Client Errors
  {
    code: 400,
    name: 'Bad Request',
    description: '잘못된 요청 구문, 잘못된 메시지 프레이밍, 또는 잘못된 요청 라우팅 때문에 서버가 요청을 처리할 수 없습니다.',
    category: '4xx',
  },
  {
    code: 401,
    name: 'Unauthorized',
    description: '요청에 인증이 필요합니다. 클라이언트는 요청을 보내기 전에 인증을 받아야 합니다.',
    category: '4xx',
  },
  {
    code: 403,
    name: 'Forbidden',
    description: '서버가 요청을 이해했지만 권한이 없어 이행을 거부합니다. 401과 달리 인증과 무관합니다.',
    category: '4xx',
  },
  {
    code: 404,
    name: 'Not Found',
    description: '서버에서 요청한 리소스를 찾을 수 없습니다. URL이 잘못되었거나 리소스가 삭제되었을 수 있습니다.',
    category: '4xx',
  },
  {
    code: 405,
    name: 'Method Not Allowed',
    description: '요청 URI가 식별하는 리소스에 대해 요청 방법을 사용할 수 없습니다.',
    category: '4xx',
  },
  {
    code: 408,
    name: 'Request Timeout',
    description: '서버가 클라이언트의 요청을 기다리는 시간이 초과했습니다.',
    category: '4xx',
  },
  {
    code: 409,
    name: 'Conflict',
    description: '요청이 현재 서버의 상태와 충돌합니다. 버전 충돌이나 중복 데이터 생성 시 발생합니다.',
    category: '4xx',
  },
  {
    code: 410,
    name: 'Gone',
    description: '요청한 리소스가 서버에서 영구적으로 삭제되었으며 더 이상 사용할 수 없습니다.',
    category: '4xx',
  },
  {
    code: 422,
    name: 'Unprocessable Entity',
    description: '요청 형식은 올바르지만 의미론적 오류로 처리할 수 없습니다. 유효성 검사 실패 시 주로 사용됩니다.',
    category: '4xx',
  },
  {
    code: 429,
    name: 'Too Many Requests',
    description: '클라이언트가 일정 시간 동안 너무 많은 요청을 보냈습니다. 속도 제한에 걸렸을 때 사용됩니다.',
    category: '4xx',
  },

  // 5xx - Server Errors
  {
    code: 500,
    name: 'Internal Server Error',
    description: '서버에서 요청을 처리하는 중에 예기치 않은 오류가 발생했습니다.',
    category: '5xx',
  },
  {
    code: 501,
    name: 'Not Implemented',
    description: '서버가 요청 메서드를 지원하지 않아서 처리할 수 없습니다.',
    category: '5xx',
  },
  {
    code: 502,
    name: 'Bad Gateway',
    description: '게이트웨이나 프록시 서버가 업스트림 서버로부터 잘못된 응답을 받았습니다.',
    category: '5xx',
  },
  {
    code: 503,
    name: 'Service Unavailable',
    description: '서버가 일시적으로 요청을 처리할 수 없습니다. 유지보수 또는 과부하 상태일 때 발생합니다.',
    category: '5xx',
  },
  {
    code: 504,
    name: 'Gateway Timeout',
    description: '게이트웨이나 프록시 서버가 업스트림 서버로부터 제때 응답을 받지 못했습니다.',
    category: '5xx',
  },
  {
    code: 505,
    name: 'HTTP Version Not Supported',
    description: '서버가 요청에 사용된 HTTP 프로토콜 버전을 지원하지 않습니다.',
    category: '5xx',
  },
]

/**
 * 모든 HTTP 상태코드를 반환합니다
 *
 * @returns HTTP 상태코드 배열
 */
export const getHttpStatuses = (): HttpStatus[] => {
  return HTTP_STATUSES
}

/**
 * 코드 번호 또는 이름으로 HTTP 상태코드를 검색합니다
 *
 * @param query - 검색어 (코드 번호 또는 이름)
 * @returns 검색 결과 배열
 */
export const searchHttpStatuses = (query: string): HttpStatus[] => {
  if (!query.trim()) return HTTP_STATUSES

  const q = query.toLowerCase().trim()
  return HTTP_STATUSES.filter(
    (status) =>
      status.code.toString().includes(q) ||
      status.name.toLowerCase().includes(q) ||
      status.description.toLowerCase().includes(q),
  )
}

/**
 * 코드 번호로 특정 HTTP 상태코드를 반환합니다
 *
 * @param code - HTTP 상태코드 번호
 * @returns HTTP 상태코드 객체 또는 undefined
 */
export const getHttpStatusByCode = (code: number): HttpStatus | undefined => {
  return HTTP_STATUSES.find((status) => status.code === code)
}
