/**
 * Slug Generator tests
 *
 * @MX:NOTE - 한국어 로마자화, URL-friendly 슬러그 변환
 * @MX:ANCHOR - SPEC-TOOLS-002: 슬러그 생성기 기능
 * @MX:REASON - 텍스트를 URL-friendly 슬러그로 변환 필요
 */
import { describe, expect, it } from 'vitest'
import { generateSlug } from '@/lib/tools/slug-generator'

describe('Slug Generator', () => {
  describe('generateSlug', () => {
    it('should convert spaces to hyphens', () => {
      expect(generateSlug('hello world')).toBe('hello-world')
    })

    it('should convert to lowercase', () => {
      expect(generateSlug('Hello World')).toBe('hello-world')
    })

    it('should remove special characters', () => {
      expect(generateSlug('hello@world!')).toBe('hello-world')
    })

    it('should remove multiple consecutive hyphens', () => {
      expect(generateSlug('hello---world')).toBe('hello-world')
    })

    it('should remove leading and trailing hyphens', () => {
      expect(generateSlug('--hello-world--')).toBe('hello-world')
    })

    it('should handle empty string', () => {
      expect(generateSlug('')).toBe('')
    })

    it('should handle only special characters', () => {
      expect(generateSlug('!!!@@@###')).toBe('')
    })

    it('should preserve numbers', () => {
      expect(generateSlug('test123')).toBe('test123')
    })

    it('should handle Korean text (transliteration)', () => {
      const result = generateSlug('안녕하세요')
      expect(result).toBeTruthy()
      expect(result.length).toBeGreaterThan(0)
    })

    it('should handle mixed Korean and English', () => {
      const result = generateSlug('안녕 hello world')
      expect(result).toBeTruthy()
      expect(result).toContain('hello')
    })

    it('should handle consecutive spaces', () => {
      expect(generateSlug('hello    world')).toBe('hello-world')
    })

    it('should handle Korean characters', () => {
      expect(generateSlug('개발자 도구')).toBeTruthy()
    })

    it('should remove underscore', () => {
      expect(generateSlug('hello_world')).toBe('hello-world')
    })
  })
})
