/**
 * UUID/ULID 생성기
 *
 * @MX:NOTE - 브라우저 네이티브 API 사용 (crypto.randomUUID, crypto.getRandomValues)
 * @MX:ANCHOR - SPEC-TOOLS-002: UUID/ULID 생성기 기능
 * @MX:REASON - UUID v4, v7, ULID 생성 및 유효성 검증 필요
 */

/**
 * ULID에 사용할 Crockford's Base32 문자셋
 */
const ULID_CHARS = '0123456789ABCDEFGHJKMNPQRSTVWXYZ'
const ULID_LENGTH = 26

/**
 * UUID v4를 생성합니다
 *
 * @returns UUID v4 문자열
 */
export const generateUUIDv4 = (): string => {
  return crypto.randomUUID()
}

/**
 * UUID v4의 유효성을 검증합니다
 *
 * @param uuid - 검증할 UUID 문자열
 * @returns 유효하면 true, 그렇지 않으면 false
 */
export const validateUUIDv4 = (uuid: string): boolean => {
  const uuidv4Regex = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
  return uuidv4Regex.test(uuid)
}

/**
 * UUID v7을 생성합니다
 * UUID v7은 시간 기반 UUID로, 타임스탬프를 포함합니다
 *
 * @returns UUID v7 문자열
 */
export const generateUUIDv7 = (): string => {
  // 현재 시간 (밀리초)
  const timestamp = Date.now()

  // 타임스탬프를 48비트로 변환
  const timestamp48 = timestamp & 0xffffffffffff

  // 16바이트 랜덤 값 생성
  const randomBytes = new Uint8Array(16)
  crypto.getRandomValues(randomBytes)

  // 첫 6바이트에 타임스탬프 설정
  randomBytes[0] = (timestamp48 >> 40) & 0xff
  randomBytes[1] = (timestamp48 >> 32) & 0xff
  randomBytes[2] = (timestamp48 >> 24) & 0xff
  randomBytes[3] = (timestamp48 >> 16) & 0xff
  randomBytes[4] = (timestamp48 >> 8) & 0xff
  randomBytes[5] = timestamp48 & 0xff

  // 버전 비트 설정 (7)
  randomBytes[6] = (randomBytes[6] & 0x0f) | 0x70

  // variant 비트 설정 (10xx)
  randomBytes[8] = (randomBytes[8] & 0x3f) | 0x80

  // UUID 포맷으로 변환
  const hex = Array.from(randomBytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')

  return [
    hex.slice(0, 8),
    hex.slice(8, 12),
    hex.slice(12, 16),
    hex.slice(16, 20),
    hex.slice(20, 32),
  ].join('-')
}

/**
 * UUID v7의 유효성을 검증합니다
 *
 * @param uuid - 검증할 UUID 문자열
 * @returns 유효하면 true, 그렇지 않으면 false
 */
export const validateUUIDv7 = (uuid: string): boolean => {
  const uuidv7Regex = /^[0-9a-f]{8}-[0-9a-f]{4}-7[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
  return uuidv7Regex.test(uuid)
}

/**
 * ULID를 생성합니다
 * ULID는 시간 기반 26문자 식별자로, UUID보다 짧고 정렬 가능합니다
 *
 * @returns ULID 문자열
 */
export const generateULID = (): string => {
  // 현재 시간 (밀리초)
  const timestamp = Date.now()

  // 타임스탬프를 48비트로 변환 (6바이트)
  const time48 = timestamp & 0xffffffffffff

  // 랜덤 80비트 생성 (10바이트)
  const randomBytes = new Uint8Array(10)
  crypto.getRandomValues(randomBytes)

  // 총 16바이트 (128비트) 배열 생성
  const bytes = new Uint8Array(16)

  // 첫 6바이트에 타임스탬프 설정
  bytes[0] = (time48 >> 40) & 0xff
  bytes[1] = (time48 >> 32) & 0xff
  bytes[2] = (time48 >> 24) & 0xff
  bytes[3] = (time48 >> 16) & 0xff
  bytes[4] = (time48 >> 8) & 0xff
  bytes[5] = time48 & 0xff

  // 나머지 10바이트에 랜덤 값 설정
  for (let i = 0; i < 10; i++) {
    bytes[6 + i] = randomBytes[i]
  }

  // 128비트를 26문자의 Crockford's Base32로 변환
  let result = ''
  for (let i = 0; i < 26; i++) {
    // 5비트씩 처리 (26 * 5 = 130비트, 마지막 2비트는 무시)
    const byteIndex = Math.floor((i * 5) / 8)
    const bitOffset = (i * 5) % 8

    let value = bytes[byteIndex] >> (8 - 5 - bitOffset)
    if (bitOffset > 3 && byteIndex < 15) {
      // 다음 바이트의 하위 비트도 필요한 경우
      value |= bytes[byteIndex + 1] << (5 - (8 - bitOffset))
    }

    result += ULID_CHARS[value & 0x1f]
  }

  return result
}

/**
 * ULID의 유효성을 검증합니다
 *
 * @param ulid - 검증할 ULID 문자열
 * @returns 유효하면 true, 그렇지 않으면 false
 */
export const validateULID = (ulid: string): boolean => {
  // 26자리 Crockford's Base32 형식 확인
  const ulidRegex = /^[0-9A-HJKMNP-Z]{26}$/
  return ulidRegex.test(ulid)
}
