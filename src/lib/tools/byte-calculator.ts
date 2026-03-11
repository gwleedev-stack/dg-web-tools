/**
 * 바이트 단위 계산기
 *
 * @MX:NOTE - Bytes, KB, MB, GB, TB 단위 변환
 * @MX:ANCHOR - SPEC-TOOLS-002: 바이트 단위 계산기 기능
 * @MX:REASON - 다양한 바이트 단위 간 변환 필요
 */

/**
 * 변환 결과 타입
 */
export interface ByteConversionResult {
  bytes: number
  kb: number
  mb: number
  gb: number
  tb: number
}

/**
 * 바이트를 킬로바이트(KB)로 변환합니다
 *
 * @param bytes - 바이트 값
 * @returns 킬로바이트 값
 */
export const bytesToKB = (bytes: number): number => {
  return bytes / 1024
}

/**
 * 바이트를 메가바이트(MB)로 변환합니다
 *
 * @param bytes - 바이트 값
 * @returns 메가바이트 값
 */
export const bytesToMB = (bytes: number): number => {
  return bytes / 1024 / 1024
}

/**
 * 바이트를 기가바이트(GB)로 변환합니다
 *
 * @param bytes - 바이트 값
 * @returns 기가바이트 값
 */
export const bytesToGB = (bytes: number): number => {
  return bytes / 1024 / 1024 / 1024
}

/**
 * 바이트를 테라바이트(TB)로 변환합니다
 *
 * @param bytes - 바이트 값
 * @returns 테라바이트 값
 */
export const bytesToTB = (bytes: number): number => {
  return bytes / 1024 / 1024 / 1024 / 1024
}

/**
 * 바이트를 모든 단위로 변환합니다
 *
 * @param bytes - 바이트 값
 * @returns 변환 결과 객체
 */
export const convertBytes = (bytes: number): ByteConversionResult => {
  return {
    bytes,
    kb: bytesToKB(bytes),
    mb: bytesToMB(bytes),
    gb: bytesToGB(bytes),
    tb: bytesToTB(bytes),
  }
}
