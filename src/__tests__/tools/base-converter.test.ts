/**
 * Base Converter tests
 *
 * @MX:NOTE - 2, 8, 10, 16진수 변환
 * @MX:ANCHOR - SPEC-TOOLS-002: 진법 변환기 기능
 * @MX:REASON - 다양한 진수 간 변환 필요
 */
import { describe, expect, it } from 'vitest'
import { convertBase } from '@/lib/tools/base-converter'

describe('Base Converter', () => {
  describe('convertBase', () => {
    it('should convert decimal to binary', () => {
      expect(convertBase('10', 10, 2)).toBe('1010')
      expect(convertBase('255', 10, 2)).toBe('11111111')
    })

    it('should convert decimal to octal', () => {
      expect(convertBase('10', 10, 8)).toBe('12')
      expect(convertBase('64', 10, 8)).toBe('100')
    })

    it('should convert decimal to hexadecimal', () => {
      expect(convertBase('255', 10, 16)).toBe('ff')
      expect(convertBase('16', 10, 16)).toBe('10')
    })

    it('should convert binary to decimal', () => {
      expect(convertBase('1010', 2, 10)).toBe('10')
      expect(convertBase('11111111', 2, 10)).toBe('255')
    })

    it('should convert octal to decimal', () => {
      expect(convertBase('12', 8, 10)).toBe('10')
      expect(convertBase('100', 8, 10)).toBe('64')
    })

    it('should convert hexadecimal to decimal', () => {
      expect(convertBase('ff', 16, 10)).toBe('255')
      expect(convertBase('10', 16, 10)).toBe('16')
    })

    it('should convert between any bases', () => {
      expect(convertBase('1010', 2, 16)).toBe('a')
      expect(convertBase('10', 16, 2)).toBe('10000')
    })

    it('should handle zero', () => {
      expect(convertBase('0', 10, 2)).toBe('0')
    })

    it('should handle negative numbers', () => {
      expect(convertBase('-10', 10, 2)).toBe('-1010')
    })

    it('should handle empty string', () => {
      expect(convertBase('', 10, 2)).toBe('')
    })

    it('should handle invalid input', () => {
      expect(convertBase('abc', 10, 2)).toBe('NaN')
    })

    it('should handle uppercase hexadecimal', () => {
      expect(convertBase('FF', 16, 10)).toBe('255')
    })
  })
})
