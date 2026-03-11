/**
 * Byte Calculator tests
 *
 * @MX:NOTE - Bytes, KB, MB, GB, TB 단위 변환
 * @MX:ANCHOR - SPEC-TOOLS-002: 바이트 단위 계산기 기능
 * @MX:REASON - 다양한 바이트 단위 간 변환 필요
 */
import { describe, expect, it } from 'vitest'
import {
  bytesToKB,
  bytesToMB,
  bytesToGB,
  bytesToTB,
  convertBytes,
} from '@/lib/tools/byte-calculator'

describe('Byte Calculator', () => {
  describe('bytesToKB', () => {
    it('should convert bytes to KB', () => {
      expect(bytesToKB(1024)).toBe(1)
      expect(bytesToKB(2048)).toBe(2)
    })

    it('should handle decimal values', () => {
      expect(bytesToKB(1536)).toBe(1.5)
    })

    it('should handle zero', () => {
      expect(bytesToKB(0)).toBe(0)
    })
  })

  describe('bytesToMB', () => {
    it('should convert bytes to MB', () => {
      expect(bytesToMB(1024 * 1024)).toBe(1)
      expect(bytesToMB(2048 * 1024)).toBe(2)
    })

    it('should handle decimal values', () => {
      expect(bytesToMB(1536 * 1024)).toBe(1.5)
    })

    it('should handle zero', () => {
      expect(bytesToMB(0)).toBe(0)
    })
  })

  describe('bytesToGB', () => {
    it('should convert bytes to GB', () => {
      expect(bytesToGB(1024 * 1024 * 1024)).toBe(1)
      expect(bytesToGB(2048 * 1024 * 1024)).toBe(2)
    })

    it('should handle decimal values', () => {
      expect(bytesToGB(1536 * 1024 * 1024)).toBe(1.5)
    })

    it('should handle zero', () => {
      expect(bytesToGB(0)).toBe(0)
    })
  })

  describe('bytesToTB', () => {
    it('should convert bytes to TB', () => {
      expect(bytesToTB(1024 * 1024 * 1024 * 1024)).toBe(1)
      expect(bytesToTB(2048 * 1024 * 1024 * 1024)).toBe(2)
    })

    it('should handle decimal values', () => {
      expect(bytesToTB(1536 * 1024 * 1024 * 1024)).toBe(1.5)
    })

    it('should handle zero', () => {
      expect(bytesToTB(0)).toBe(0)
    })
  })

  describe('convertBytes', () => {
    it('should convert bytes to all units', () => {
      const result = convertBytes(1536)
      expect(result).toEqual({
        bytes: 1536,
        kb: 1.5,
        mb: 0.00146484375,
        gb: 0.000001430511474609375,
        tb: 1.3969838619232178e-9,
      })
    })

    it('should handle zero', () => {
      const result = convertBytes(0)
      expect(result).toEqual({
        bytes: 0,
        kb: 0,
        mb: 0,
        gb: 0,
        tb: 0,
      })
    })

    it('should handle large values', () => {
      const result = convertBytes(2 * 1024 * 1024 * 1024 * 1024)
      expect(result).toEqual({
        bytes: 2199023255552,
        kb: 2147483648,
        mb: 2097152,
        gb: 2048,
        tb: 2,
      })
    })
  })
})
