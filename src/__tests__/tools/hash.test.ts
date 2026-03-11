/**
 * 해시 생성기 - 순수 함수 단위 테스트
 */
import { describe, it, expect } from 'vitest'
import { sha256, sha512, md5, bcryptHash, bcryptVerify } from '@/lib/tools/hash'

describe('sha256', () => {
  it('알려진 SHA-256 해시를 생성한다', async () => {
    // "hello" 의 SHA-256
    const result = await sha256('hello')
    expect(result).toBe(
      '2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824'
    )
  })

  it('빈 문자열의 SHA-256을 생성한다', async () => {
    const result = await sha256('')
    expect(result).toBe(
      'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855'
    )
  })

  it('64자 16진수 문자열을 반환한다', async () => {
    const result = await sha256('test')
    expect(result).toMatch(/^[a-f0-9]{64}$/)
  })
})

describe('sha512', () => {
  it('알려진 SHA-512 해시를 생성한다', async () => {
    // "hello" 의 SHA-512
    const result = await sha512('hello')
    expect(result).toBe(
      '9b71d224bd62f3785d96d46ad3ea3d73319bfbc2890caadae2dff72519673ca72323c3d99ba5c11d7c7acc6e14b8c5da0c4663475c2e5c3adef46f73bcdec043'
    )
  })

  it('128자 16진수 문자열을 반환한다', async () => {
    const result = await sha512('test')
    expect(result).toMatch(/^[a-f0-9]{128}$/)
  })
})

describe('md5', () => {
  it('알려진 MD5 해시를 생성한다', () => {
    // "hello" 의 MD5
    const result = md5('hello')
    expect(result).toBe('5d41402abc4b2a76b9719d911017c592')
  })

  it('빈 문자열의 MD5를 생성한다', () => {
    const result = md5('')
    expect(result).toBe('d41d8cd98f00b204e9800998ecf8427e')
  })

  it('32자 16진수 문자열을 반환한다', () => {
    const result = md5('test')
    expect(result).toMatch(/^[a-f0-9]{32}$/)
  })
})

describe('bcryptHash', () => {
  it('bcrypt 해시를 생성한다 ($2b$ 접두사)', async () => {
    const result = await bcryptHash('password', 4)
    expect(result).toMatch(/^\$2[ab]\$/)
  }, 15000)

  it('생성된 bcrypt 해시를 검증할 수 있다', async () => {
    const hash = await bcryptHash('mypassword', 4)
    const isValid = await bcryptVerify('mypassword', hash)
    expect(isValid).toBe(true)
  }, 15000)

  it('잘못된 비밀번호로 검증하면 false를 반환한다', async () => {
    const hash = await bcryptHash('correct', 4)
    const isValid = await bcryptVerify('wrong', hash)
    expect(isValid).toBe(false)
  }, 15000)
})
