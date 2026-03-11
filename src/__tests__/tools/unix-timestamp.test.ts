/**
 * Unix Timestamp Converter tests
 *
 * @MX:NOTE - Unix 타임스탬프와 날짜/시간 양방향 변환
 * @MX:ANCHOR - SPEC-TOOLS-002: Unix 타임스탬프 변환기 기능
 * @MX:REASON - 타임스탬프와 날짜/시간 간 변환 필요
 */
import { describe, expect, it } from 'vitest'
import {
  timestampToDateTime,
  dateTimeToTimestamp,
  getCurrentTimestamp,
} from '@/lib/tools/unix-timestamp'

describe('Unix Timestamp Converter', () => {
  describe('timestampToDateTime', () => {
    it('should convert timestamp to ISO string', () => {
      const timestamp = 1234567890
      const result = timestampToDateTime(timestamp)
      expect(result).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/)
    })

    it('should handle zero timestamp', () => {
      const result = timestampToDateTime(0)
      expect(result).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/)
    })

    it('should handle negative timestamp', () => {
      const result = timestampToDateTime(-1000000000)
      expect(result).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/)
    })

    it('should handle string timestamp', () => {
      const result = timestampToDateTime('1234567890')
      expect(result).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/)
    })

    it('should handle empty string', () => {
      const result = timestampToDateTime('')
      expect(result).toBe('')
    })
  })

  describe('dateTimeToTimestamp', () => {
    it('should convert ISO string to timestamp', () => {
      const dateStr = '2009-02-13T23:31:30.000Z'
      const result = dateTimeToTimestamp(dateStr)
      expect(result).toBe(1234567890)
    })

    it('should handle empty string', () => {
      const result = dateTimeToTimestamp('')
      expect(result).toBe('')
    })

    it('should handle invalid date string', () => {
      const result = dateTimeToTimestamp('invalid')
      expect(result).toBeNaN()
    })
  })

  describe('getCurrentTimestamp', () => {
    it('should return current timestamp', () => {
      const result = getCurrentTimestamp()
      expect(typeof result).toBe('number')
      expect(result).toBeGreaterThan(0)
    })
  })
})
