/**
 * Random String Generator tests
 *
 * @MX:NOTE - 브라우저 네이티브 API 테스트 (crypto.getRandomValues)
 * @MX:ANCHOR - SPEC-TOOLS-002: 랜덤 문자열 생성기 기능
 * @MX:REASON - 다양한 문자셋으로 랜덤 문자열 생성 필요
 */
import { describe, expect, it } from 'vitest'
import { generateRandomString } from '@/lib/tools/random-string'

describe('Random String Generator', () => {
  describe('generateRandomString', () => {
    it('should generate string with correct length', () => {
      const length = 10
      const result = generateRandomString(length, {
        includeUppercase: true,
        includeLowercase: true,
      })
      expect(result).toHaveLength(length)
    })

    it('should generate different strings on each call', () => {
      const length = 10
      const result1 = generateRandomString(length, {
        includeUppercase: true,
        includeLowercase: true,
      })
      const result2 = generateRandomString(length, {
        includeUppercase: true,
        includeLowercase: true,
      })
      expect(result1).not.toBe(result2)
    })

    it('should include uppercase letters when specified', () => {
      const length = 100
      const result = generateRandomString(length, {
        includeUppercase: true,
        includeLowercase: false,
        includeNumbers: false,
        includeSpecialChars: false,
      })
      expect(result).toMatch(/^[A-Z]+$/)
    })

    it('should include lowercase letters when specified', () => {
      const length = 100
      const result = generateRandomString(length, {
        includeUppercase: false,
        includeLowercase: true,
        includeNumbers: false,
        includeSpecialChars: false,
      })
      expect(result).toMatch(/^[a-z]+$/)
    })

    it('should include numbers when specified', () => {
      const length = 100
      const result = generateRandomString(length, {
        includeUppercase: false,
        includeLowercase: false,
        includeNumbers: true,
        includeSpecialChars: false,
      })
      expect(result).toMatch(/^[0-9]+$/)
    })

    it('should include special characters when specified', () => {
      const length = 100
      const result = generateRandomString(length, {
        includeUppercase: false,
        includeLowercase: false,
        includeNumbers: false,
        includeSpecialChars: true,
      })
      expect(result).toMatch(/^[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]+$/)
    })

    it('should include all character types when all specified', () => {
      const length = 100
      const result = generateRandomString(length, {
        includeUppercase: true,
        includeLowercase: true,
        includeNumbers: true,
        includeSpecialChars: true,
      })
      // 모든 문자 타입이 포함되어 있는지 확인
      expect(result).toMatch(/[A-Z]/)
      expect(result).toMatch(/[a-z]/)
      expect(result).toMatch(/[0-9]/)
      expect(result).toMatch(/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/)
    })

    it('should handle minimum length (1)', () => {
      const length = 1
      const result = generateRandomString(length, {
        includeUppercase: true,
        includeLowercase: true,
      })
      expect(result).toHaveLength(length)
    })

    it('should handle maximum length (1000)', () => {
      const length = 1000
      const result = generateRandomString(length, {
        includeUppercase: true,
        includeLowercase: true,
      })
      expect(result).toHaveLength(length)
    })

    it('should throw error for invalid length (0)', () => {
      expect(() =>
        generateRandomString(0, {
          includeUppercase: true,
          includeLowercase: true,
        })
      ).toThrow('Length must be between 1 and 1000')
    })

    it('should throw error for invalid length (> 1000)', () => {
      expect(() =>
        generateRandomString(1001, {
          includeUppercase: true,
          includeLowercase: true,
        })
      ).toThrow('Length must be between 1 and 1000')
    })

    it('should throw error when no character type selected', () => {
      expect(() =>
        generateRandomString(10, {
          includeUppercase: false,
          includeLowercase: false,
          includeNumbers: false,
          includeSpecialChars: false,
        })
      ).toThrow('At least one character type must be selected')
    })
  })
})
