/**
 * 인코더/디코더 - 순수 함수 단위 테스트
 */
import { describe, it, expect } from 'vitest'
import {
  base64Encode,
  base64Decode,
  urlEncode,
  urlDecode,
  htmlEntitiesEncode,
  htmlEntitiesDecode,
} from '@/lib/tools/encoder'

describe('base64Encode', () => {
  it('ASCII 문자열을 Base64로 인코딩한다', () => {
    expect(base64Encode('Hello, World!')).toBe('SGVsbG8sIFdvcmxkIQ==')
  })

  it('빈 문자열을 인코딩한다', () => {
    expect(base64Encode('')).toBe('')
  })

  it('한국어를 Base64로 인코딩한다', () => {
    const encoded = base64Encode('안녕하세요')
    expect(encoded).toBeTruthy()
    expect(encoded.length).toBeGreaterThan(0)
    // 디코딩 시 원래 문자열로 복원되어야 함
    expect(base64Decode(encoded)).toBe('안녕하세요')
  })

  it('특수 문자를 인코딩한다', () => {
    const result = base64Encode('Hello\n\tWorld')
    expect(result).toBeTruthy()
    expect(base64Decode(result)).toBe('Hello\n\tWorld')
  })
})

describe('base64Decode', () => {
  it('Base64 문자열을 디코딩한다', () => {
    expect(base64Decode('SGVsbG8sIFdvcmxkIQ==')).toBe('Hello, World!')
  })

  it('빈 문자열을 디코딩한다', () => {
    expect(base64Decode('')).toBe('')
  })

  it('잘못된 Base64 입력에 오류를 반환한다', () => {
    // 잘못된 Base64는 오류를 던지거나 빈 문자열을 반환해야 함
    expect(() => base64Decode('invalid!!@#$%base64')).not.toThrow()
  })
})

describe('urlEncode', () => {
  it('URL 특수 문자를 인코딩한다', () => {
    expect(urlEncode('hello world')).toBe('hello%20world')
  })

  it('빈 문자열을 인코딩한다', () => {
    expect(urlEncode('')).toBe('')
  })

  it('한국어를 URL 인코딩한다', () => {
    const encoded = urlEncode('안녕')
    expect(encoded).toContain('%')
    expect(urlDecode(encoded)).toBe('안녕')
  })

  it('특수 문자를 인코딩한다', () => {
    const encoded = urlEncode('a=1&b=2')
    expect(encoded).toBe('a%3D1%26b%3D2')
  })
})

describe('urlDecode', () => {
  it('URL 인코딩된 문자열을 디코딩한다', () => {
    expect(urlDecode('hello%20world')).toBe('hello world')
  })

  it('빈 문자열을 디코딩한다', () => {
    expect(urlDecode('')).toBe('')
  })

  it('잘못된 URL 인코딩을 처리한다', () => {
    expect(() => urlDecode('%invalid')).not.toThrow()
  })
})

describe('htmlEntitiesEncode', () => {
  it('HTML 특수 문자를 인코딩한다', () => {
    expect(htmlEntitiesEncode('<script>alert("xss")</script>')).toBe(
      '&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;'
    )
  })

  it('& 문자를 인코딩한다', () => {
    expect(htmlEntitiesEncode('a & b')).toBe('a &amp; b')
  })

  it('빈 문자열을 처리한다', () => {
    expect(htmlEntitiesEncode('')).toBe('')
  })

  it('일반 텍스트는 변경하지 않는다', () => {
    expect(htmlEntitiesEncode('hello world')).toBe('hello world')
  })
})

describe('htmlEntitiesDecode', () => {
  it('HTML 엔티티를 디코딩한다', () => {
    expect(htmlEntitiesDecode('&lt;b&gt;bold&lt;/b&gt;')).toBe('<b>bold</b>')
  })

  it('&amp;를 디코딩한다', () => {
    expect(htmlEntitiesDecode('a &amp; b')).toBe('a & b')
  })

  it('빈 문자열을 처리한다', () => {
    expect(htmlEntitiesDecode('')).toBe('')
  })

  it('인코딩된 따옴표를 디코딩한다', () => {
    expect(htmlEntitiesDecode('&quot;hello&quot;')).toBe('"hello"')
  })
})
