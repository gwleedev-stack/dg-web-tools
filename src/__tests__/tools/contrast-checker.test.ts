/**
 * Color Contrast Checker Tool Tests
 */

import { describe, it, expect } from 'vitest'
import {
  calculateContrastRatio,
  getWCAGLevel,
  isWCAGCompliant,
  hexToRgb,
  type WCAGLevel,
} from '@/lib/tools/contrast-checker'

describe('Contrast Checker', () => {
  describe('calculateContrastRatio', () => {
    it('should calculate contrast for black and white', () => {
      const ratio = calculateContrastRatio('#000000', '#ffffff')
      expect(ratio).toBe(21)
    })

    it('should calculate contrast for white and black', () => {
      const ratio = calculateContrastRatio('#ffffff', '#000000')
      expect(ratio).toBe(21)
    })

    it('should calculate contrast for dark gray and light gray', () => {
      const ratio = calculateContrastRatio('#333333', '#eeeeee')
      expect(ratio).toBeGreaterThan(10)
    })

    it('should calculate contrast for similar colors', () => {
      const ratio = calculateContrastRatio('#666666', '#777777')
      expect(ratio).toBeLessThan(3)
    })

    it('should handle hex format', () => {
      const ratio = calculateContrastRatio('#ff0000', '#00ff00')
      expect(ratio).toBeGreaterThan(0)
    })

    it('should handle 3-digit hex format', () => {
      const ratio = calculateContrastRatio('#f00', '#0f0')
      expect(ratio).toBeGreaterThan(0)
    })

    it('should handle rgb format', () => {
      const ratio = calculateContrastRatio('rgb(255, 0, 0)', 'rgb(0, 255, 0)')
      expect(ratio).toBeGreaterThan(0)
    })

    it('should handle empty strings', () => {
      const ratio = calculateContrastRatio('', '')
      expect(ratio).toBe(1)
    })

    it('should handle null inputs', () => {
      const ratio = calculateContrastRatio(null as unknown as string, null as unknown as string)
      expect(ratio).toBe(1)
    })
  })

  describe('getWCAGLevel', () => {
    it('should return AAA for 21:1 ratio', () => {
      const level = getWCAGLevel(21, 'large', 'AA')
      expect(level).toBe('AAA')
    })

    it('should return AAA for 7:1 ratio for normal text', () => {
      const level = getWCAGLevel(7, 'normal', 'AA')
      expect(level).toBe('AAA')
    })

    it('should return AA for 4.5:1 ratio for normal text', () => {
      const level = getWCAGLevel(4.5, 'normal', 'AA')
      expect(level).toBe('AA')
    })

    it('should return AAA for 4.5:1 ratio for large text', () => {
      const level = getWCAGLevel(4.5, 'large', 'AA')
      expect(level).toBe('AAA')
    })

    it('should return AA for 3:1 ratio for large text', () => {
      const level = getWCAGLevel(3, 'large', 'AA')
      expect(level).toBe('AA')
    })

    it('should return FAIL for 2:1 ratio', () => {
      const level = getWCAGLevel(2, 'normal', 'AA')
      expect(level).toBe('FAIL')
    })

    it('should return FAIL for 1:1 ratio', () => {
      const level = getWCAGLevel(1, 'normal', 'AA')
      expect(level).toBe('FAIL')
    })
  })

  describe('isWCAGCompliant', () => {
    it('should return true for AAA compliant', () => {
      const compliant = isWCAGCompliant(21, 'normal', 'AAA')
      expect(compliant).toBe(true)
    })

    it('should return true for AA compliant', () => {
      const compliant = isWCAGCompliant(4.5, 'normal', 'AA')
      expect(compliant).toBe(true)
    })

    it('should return false for non-compliant', () => {
      const compliant = isWCAGCompliant(2, 'normal', 'AA')
      expect(compliant).toBe(false)
    })

    it('should handle large text requirements', () => {
      const compliant = isWCAGCompliant(3, 'large', 'AA')
      expect(compliant).toBe(true)
    })
  })

  describe('hexToRgb', () => {
    it('should convert 6-digit hex to rgb', () => {
      const rgb = hexToRgb('#ff0000')
      expect(rgb).toEqual({ r: 255, g: 0, b: 0 })
    })

    it('should convert 3-digit hex to rgb', () => {
      const rgb = hexToRgb('#f00')
      expect(rgb).toEqual({ r: 255, g: 0, b: 0 })
    })

    it('should handle white', () => {
      const rgb = hexToRgb('#ffffff')
      expect(rgb).toEqual({ r: 255, g: 255, b: 255 })
    })

    it('should handle black', () => {
      const rgb = hexToRgb('#000000')
      expect(rgb).toEqual({ r: 0, g: 0, b: 0 })
    })

    it('should handle empty string', () => {
      const rgb = hexToRgb('')
      expect(rgb).toEqual({ r: 0, g: 0, b: 0 })
    })

    it('should handle null input', () => {
      const rgb = hexToRgb(null as unknown as string)
      expect(rgb).toEqual({ r: 0, g: 0, b: 0 })
    })
  })
})
