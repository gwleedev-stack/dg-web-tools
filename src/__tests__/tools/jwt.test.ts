/**
 * JWT 디코더 - 순수 함수 단위 테스트
 */
import { describe, it, expect } from 'vitest'
import { decodeJwt, getExpirationStatus } from '@/lib/tools/jwt'

// 테스트용 JWT (만료된 것)
// Header: {"alg":"HS256","typ":"JWT"}
// Payload: {"sub":"1234567890","name":"John Doe","iat":1516239022,"exp":1516239022}
const EXPIRED_JWT =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyLCJleHAiOjE1MTYyMzkwMjJ9.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c'

// Header: {"alg":"HS256","typ":"JWT"}
// Payload: {"sub":"1234567890","name":"John Doe","iat":1516239022} (만료 없음)
const NO_EXPIRY_JWT =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c'

// 미래 만료 JWT (실제 현재 시각 기준 미래)
const FUTURE_EXP = Math.floor(Date.now() / 1000) + 3600 // 1시간 후

describe('decodeJwt', () => {
  it('유효한 JWT 토큰을 디코딩한다', () => {
    const result = decodeJwt(EXPIRED_JWT)
    expect(result.header).toBeDefined()
    expect(result.payload).toBeDefined()
    expect(result.signature).toBeDefined()
    expect(result.error).toBeUndefined()
  })

  it('header에 알고리즘 정보가 포함된다', () => {
    const result = decodeJwt(EXPIRED_JWT)
    expect(result.header?.alg).toBe('HS256')
    expect(result.header?.typ).toBe('JWT')
  })

  it('payload에 사용자 정보가 포함된다', () => {
    const result = decodeJwt(EXPIRED_JWT)
    expect(result.payload?.sub).toBe('1234567890')
    expect(result.payload?.name).toBe('John Doe')
  })

  it('잘못된 JWT 형식에 오류를 반환한다', () => {
    const result = decodeJwt('not.a.jwt.token.here')
    expect(result.error).toBeTruthy()
  })

  it('단일 점만 있는 경우 오류를 반환한다', () => {
    const result = decodeJwt('onlyonepart')
    expect(result.error).toBeTruthy()
  })

  it('잘못된 base64 payload에 오류를 반환한다', () => {
    const result = decodeJwt('validheader.invalid!!!base64.signature')
    expect(result.error).toBeTruthy()
  })

  it('signature 부분을 문자열로 반환한다', () => {
    const result = decodeJwt(EXPIRED_JWT)
    expect(typeof result.signature).toBe('string')
    expect(result.signature!.length).toBeGreaterThan(0)
  })
})

describe('getExpirationStatus', () => {
  it('만료된 JWT를 expired로 반환한다', () => {
    const status = getExpirationStatus(1516239022) // 과거 시간
    expect(status).toBe('expired')
  })

  it('exp 없는 JWT를 no-expiry로 반환한다', () => {
    const status = getExpirationStatus(undefined)
    expect(status).toBe('no-expiry')
  })

  it('미래 만료 JWT를 valid로 반환한다', () => {
    const status = getExpirationStatus(FUTURE_EXP)
    expect(status).toBe('valid')
  })
})
