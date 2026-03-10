/**
 * 해시 생성기 도구
 *
 * @MX:NOTE - Web Crypto API 사용하여 SHA-256/SHA-512 해시 생성, bcryptjs 사용하여 bcrypt 해시 생성
 * @MX:ANCHOR - REQ-TOOL-003: 해시 생성 기능 제공
 * @MX:REASON - 비밀번호 해싱 및 데이터 무결성 검증 필요
 */

import * as bcrypt from 'bcryptjs'

/**
 * SHA-256 해시를 생성합니다
 *
 * @param s - 해싱할 문자열
 * @returns 64자 16진수 SHA-256 해시
 */
export const sha256 = async (s: string): Promise<string> => {
  // 빈 문자열 처리
  if (!s || s.length === 0) {
    s = ''
  }

  // TextEncoder로 UTF-8 바이트로 인코딩
  const encoder = new TextEncoder()
  const data = encoder.encode(s)

  // SHA-256 해시 생성
  const hashBuffer = await crypto.subtle.digest('SHA-256', data)

  // ArrayBuffer를 16진수 문자열로 변환
  const hashArray = Array.from(new Uint8Array(hashBuffer))
  const hashHex = hashArray.map((b) => b.toString(16).padStart(2, '0')).join('')

  return hashHex
}

/**
 * SHA-512 해시를 생성합니다
 *
 * @param s - 해싱할 문자열
 * @returns 128자 16진수 SHA-512 해시
 */
export const sha512 = async (s: string): Promise<string> => {
  // 빈 문자열 처리
  if (!s || s.length === 0) {
    s = ''
  }

  // TextEncoder로 UTF-8 바이트로 인코딩
  const encoder = new TextEncoder()
  const data = encoder.encode(s)

  // SHA-512 해시 생성
  const hashBuffer = await crypto.subtle.digest('SHA-512', data)

  // ArrayBuffer를 16진수 문자열로 변환
  const hashArray = Array.from(new Uint8Array(hashBuffer))
  const hashHex = hashArray.map((b) => b.toString(16).padStart(2, '0')).join('')

  return hashHex
}

/**
 * MD5 해시를 생성합니다 (순수 JavaScript 구현)
 *
 * @param s - 해싱할 문자열
 * @returns 32자 16진수 MD5 해시
 *
 * @MX:NOTE - MD5는 보안 목적으로 사용 금지. 체크섬 확인 용도로만 사용
 * @MX:NOTE - Web Crypto API가 MD5를 지원하지 않으므로 순수 JS 구현 사용
 */
export const md5 = (s: string): string => {
  // MD5 구현 - RFC 1321 기반
  function safeAdd(x: number, y: number): number {
    const lsw = (x & 0xffff) + (y & 0xffff)
    const msw = (x >> 16) + (y >> 16) + (lsw >> 16)
    return (msw << 16) | (lsw & 0xffff)
  }

  function bitRotateLeft(num: number, cnt: number): number {
    return (num << cnt) | (num >>> (32 - cnt))
  }

  function md5cmn(q: number, a: number, b: number, x: number, s: number, t: number): number {
    return safeAdd(bitRotateLeft(safeAdd(safeAdd(a, q), safeAdd(x, t)), s), b)
  }

  function md5ff(a: number, b: number, c: number, d: number, x: number, s: number, t: number): number {
    return md5cmn((b & c) | (~b & d), a, b, x, s, t)
  }

  function md5gg(a: number, b: number, c: number, d: number, x: number, s: number, t: number): number {
    return md5cmn((b & d) | (c & ~d), a, b, x, s, t)
  }

  function md5hh(a: number, b: number, c: number, d: number, x: number, s: number, t: number): number {
    return md5cmn(b ^ c ^ d, a, b, x, s, t)
  }

  function md5ii(a: number, b: number, c: number, d: number, x: number, s: number, t: number): number {
    return md5cmn(c ^ (b | ~d), a, b, x, s, t)
  }

  function md5blks(s: string): number[] {
    const nblk = ((s.length + 8) >> 6) + 1
    const blks: number[] = new Array(nblk * 16).fill(0)
    let i: number
    for (i = 0; i < s.length; i++) {
      blks[i >> 2] |= s.charCodeAt(i) << ((i % 4) * 8)
    }
    blks[i >> 2] |= 0x80 << ((i % 4) * 8)
    blks[nblk * 16 - 2] = s.length * 8
    return blks
  }

  function md5(s: string): string {
    const x = md5blks(s)
    let a = 1732584193
    let b = -271733879
    let c = -1732584194
    let d = 271733878

    for (let i = 0; i < x.length; i += 16) {
      const olda = a
      const oldb = b
      const oldc = c
      const oldd = d

      a = md5ff(a, b, c, d, x[i], 7, -680876936)
      d = md5ff(d, a, b, c, x[i + 1], 12, -389564586)
      c = md5ff(c, d, a, b, x[i + 2], 17, 606105819)
      b = md5ff(b, c, d, a, x[i + 3], 22, -1044525330)
      a = md5ff(a, b, c, d, x[i + 4], 7, -176418897)
      d = md5ff(d, a, b, c, x[i + 5], 12, 1200080426)
      c = md5ff(c, d, a, b, x[i + 6], 17, -1473231341)
      b = md5ff(b, c, d, a, x[i + 7], 22, -45705983)
      a = md5ff(a, b, c, d, x[i + 8], 7, 1770035416)
      d = md5ff(d, a, b, c, x[i + 9], 12, -1958414417)
      c = md5ff(c, d, a, b, x[i + 10], 17, -42063)
      b = md5ff(b, c, d, a, x[i + 11], 22, -1990404162)
      a = md5ff(a, b, c, d, x[i + 12], 7, 1804603682)
      d = md5ff(d, a, b, c, x[i + 13], 12, -40341101)
      c = md5ff(c, d, a, b, x[i + 14], 17, -1502002290)
      b = md5ff(b, c, d, a, x[i + 15], 22, 1236535329)

      a = md5gg(a, b, c, d, x[i + 1], 5, -165796510)
      d = md5gg(d, a, b, c, x[i + 6], 9, -1069501632)
      c = md5gg(c, d, a, b, x[i + 11], 14, 643717713)
      b = md5gg(b, c, d, a, x[i], 20, -373897302)
      a = md5gg(a, b, c, d, x[i + 5], 5, -701558691)
      d = md5gg(d, a, b, c, x[i + 10], 9, 38016083)
      c = md5gg(c, d, a, b, x[i + 15], 14, -660478335)
      b = md5gg(b, c, d, a, x[i + 4], 20, -405537848)
      a = md5gg(a, b, c, d, x[i + 9], 5, 568446438)
      d = md5gg(d, a, b, c, x[i + 14], 9, -1019803690)
      c = md5gg(c, d, a, b, x[i + 3], 14, -187363961)
      b = md5gg(b, c, d, a, x[i + 8], 20, 1163531501)
      a = md5gg(a, b, c, d, x[i + 13], 5, -1444681467)
      d = md5gg(d, a, b, c, x[i + 2], 9, -51403784)
      c = md5gg(c, d, a, b, x[i + 7], 14, 1735328473)
      b = md5gg(b, c, d, a, x[i + 12], 20, -1926607734)

      a = md5hh(a, b, c, d, x[i + 5], 4, -378558)
      d = md5hh(d, a, b, c, x[i + 8], 11, -2022574463)
      c = md5hh(c, d, a, b, x[i + 11], 16, 1839030562)
      b = md5hh(b, c, d, a, x[i + 14], 23, -35309556)
      a = md5hh(a, b, c, d, x[i + 1], 4, -1530992060)
      d = md5hh(d, a, b, c, x[i + 4], 11, 1272893353)
      c = md5hh(c, d, a, b, x[i + 7], 16, -155497632)
      b = md5hh(b, c, d, a, x[i + 10], 23, -1094730640)
      a = md5hh(a, b, c, d, x[i + 13], 4, 681279174)
      d = md5hh(d, a, b, c, x[i], 11, -358537222)
      c = md5hh(c, d, a, b, x[i + 3], 16, -722521979)
      b = md5hh(b, c, d, a, x[i + 6], 23, 76029189)
      a = md5hh(a, b, c, d, x[i + 9], 4, -640364487)
      d = md5hh(d, a, b, c, x[i + 12], 11, -421815835)
      c = md5hh(c, d, a, b, x[i + 15], 16, 530742520)
      b = md5hh(b, c, d, a, x[i + 2], 23, -995338651)

      a = md5ii(a, b, c, d, x[i], 6, -198630844)
      d = md5ii(d, a, b, c, x[i + 7], 10, 1126891415)
      c = md5ii(c, d, a, b, x[i + 14], 15, -1416354905)
      b = md5ii(b, c, d, a, x[i + 5], 21, -57434055)
      a = md5ii(a, b, c, d, x[i + 12], 6, 1700485571)
      d = md5ii(d, a, b, c, x[i + 3], 10, -1894986606)
      c = md5ii(c, d, a, b, x[i + 10], 15, -1051523)
      b = md5ii(b, c, d, a, x[i + 1], 21, -2054922799)
      a = md5ii(a, b, c, d, x[i + 8], 6, 1873313359)
      d = md5ii(d, a, b, c, x[i + 15], 10, -30611744)
      c = md5ii(c, d, a, b, x[i + 6], 15, -1560198380)
      b = md5ii(b, c, d, a, x[i + 13], 21, 1309151649)
      a = md5ii(a, b, c, d, x[i + 4], 6, -145523070)
      d = md5ii(d, a, b, c, x[i + 11], 10, -1120210379)
      c = md5ii(c, d, a, b, x[i + 2], 15, 718787259)
      b = md5ii(b, c, d, a, x[i + 9], 21, -343485551)

      a = safeAdd(a, olda)
      b = safeAdd(b, oldb)
      c = safeAdd(c, oldc)
      d = safeAdd(d, oldd)
    }

    // 결과를 리틀 엔디안 16진수로 변환
    return [a, b, c, d]
      .map((v) =>
        [v & 0xff, (v >> 8) & 0xff, (v >> 16) & 0xff, (v >> 24) & 0xff]
          .map((b) => b.toString(16).padStart(2, '0'))
          .join('')
      )
      .join('')
  }

  return md5(s)
}

/**
 * bcrypt 해시를 생성합니다
 *
 * @param s - 해싱할 문자열
 * @param rounds - bcrypt 라운드 수 (기본값: 10)
 * @returns $2b$ 접두사를 가진 bcrypt 해시
 */
export const bcryptHash = async (s: string, rounds: number = 10): Promise<string> => {
  // 빈 문자열 처리
  if (!s || s.length === 0) {
    s = ''
  }

  // bcryptjs로 해싱
  const salt = await bcrypt.genSalt(rounds)
  const hash = await bcrypt.hash(s, salt)

  return hash
}

/**
 * bcrypt 해시를 검증합니다
 *
 * @param s - 검증할 원본 문자열
 * @param hash - bcrypt 해시
 * @returns 검증 결과
 */
export const bcryptVerify = async (s: string, hash: string): Promise<boolean> => {
  // 빈 문자열 처리
  if (!s || s.length === 0) {
    s = ''
  }

  if (!hash || hash.length === 0) {
    return false
  }

  // bcryptjs로 검증
  const result = await bcrypt.compare(s, hash)

  return result
}
