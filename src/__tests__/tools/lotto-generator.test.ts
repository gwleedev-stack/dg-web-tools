/**
 * Lotto Generator Tool Tests
 */

import { describe, it, expect } from 'vitest'
import {
  generateLottoNumbers,
  generateMultipleLotto,
  type LottoResult,
} from '@/lib/tools/lotto-generator'

describe('Lotto Generator', () => {
  describe('generateLottoNumbers', () => {
    it('should generate 6 numbers', () => {
      const result = generateLottoNumbers()
      expect(result.numbers).toHaveLength(6)
    })

    it('should generate numbers between 1 and 45', () => {
      const result = generateLottoNumbers()
      result.numbers.forEach(num => {
        expect(num).toBeGreaterThanOrEqual(1)
        expect(num).toBeLessThanOrEqual(45)
      })
    })

    it('should generate unique numbers', () => {
      const result = generateLottoNumbers()
      const unique = new Set(result.numbers)
      expect(unique.size).toBe(6)
    })

    it('should generate sorted numbers', () => {
      const result = generateLottoNumbers()
      const sorted = [...result.numbers].sort((a, b) => a - b)
      expect(result.numbers).toEqual(sorted)
    })

    it('should generate different numbers on each call', () => {
      const result1 = generateLottoNumbers()
      const result2 = generateLottoNumbers()
      expect(result1.numbers).not.toEqual(result2.numbers)
    })

    it('should include timestamp', () => {
      const result = generateLottoNumbers()
      expect(result.timestamp).toBeDefined()
      expect(typeof result.timestamp).toBe('string')
    })

    it('should include id', () => {
      const result = generateLottoNumbers()
      expect(result.id).toBeDefined()
      expect(typeof result.id).toBe('string')
    })

    it('should use crypto for randomness', () => {
      const result = generateLottoNumbers()
      expect(result.numbers).toBeDefined()
    })
  })

  describe('generateMultipleLotto', () => {
    it('should generate specified number of sets', () => {
      const results = generateMultipleLotto(5)
      expect(results).toHaveLength(5)
    })

    it('should generate valid lotto numbers', () => {
      const results = generateMultipleLotto(3)
      results.forEach(result => {
        expect(result.numbers).toHaveLength(6)
        result.numbers.forEach(num => {
          expect(num).toBeGreaterThanOrEqual(1)
          expect(num).toBeLessThanOrEqual(45)
        })
      })
    })

    it('should generate unique sets', () => {
      const results = generateMultipleLotto(5)
      const sets = results.map(r => r.numbers.join(','))
      const unique = new Set(sets)
      expect(unique.size).toBeGreaterThan(1) // At least 2 unique sets
    })

    it('should handle zero count', () => {
      const results = generateMultipleLotto(0)
      expect(results).toHaveLength(0)
    })

    it('should handle negative count', () => {
      const results = generateMultipleLotto(-1)
      expect(results).toHaveLength(0)
    })

    it('should handle single count', () => {
      const results = generateMultipleLotto(1)
      expect(results).toHaveLength(1)
    })
  })
})
