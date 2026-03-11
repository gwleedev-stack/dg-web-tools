/**
 * HTTP 상태코드 레퍼런스 테스트
 *
 * @MX:NOTE - HTTP 상태코드 데이터 및 검색 기능 테스트
 * @MX:ANCHOR - SPEC-TOOLS-002: HTTP 상태코드 레퍼런스
 * @MX:REASON - 상태코드 데이터 정확성 및 검색 기능 검증
 */
import { describe, expect, it } from 'vitest'
import {
  getHttpStatuses,
  searchHttpStatuses,
  getHttpStatusByCode,
  type HttpStatus,
} from '@/lib/tools/http-status'

describe('HTTP Status Code Reference', () => {
  describe('getHttpStatuses', () => {
    it('should return an array of HTTP statuses', () => {
      const statuses = getHttpStatuses()
      expect(Array.isArray(statuses)).toBe(true)
      expect(statuses.length).toBeGreaterThan(0)
    })

    it('should include required status codes', () => {
      const statuses = getHttpStatuses()
      const codes = statuses.map((s) => s.code)

      // 1xx
      expect(codes).toContain(100)
      expect(codes).toContain(101)

      // 2xx
      expect(codes).toContain(200)
      expect(codes).toContain(201)
      expect(codes).toContain(204)

      // 3xx
      expect(codes).toContain(301)
      expect(codes).toContain(302)
      expect(codes).toContain(304)

      // 4xx
      expect(codes).toContain(400)
      expect(codes).toContain(401)
      expect(codes).toContain(403)
      expect(codes).toContain(404)
      expect(codes).toContain(405)
      expect(codes).toContain(408)
      expect(codes).toContain(409)
      expect(codes).toContain(429)

      // 5xx
      expect(codes).toContain(500)
      expect(codes).toContain(502)
      expect(codes).toContain(503)
      expect(codes).toContain(504)
    })

    it('should have correct structure for each status', () => {
      const statuses = getHttpStatuses()

      statuses.forEach((status) => {
        expect(typeof status.code).toBe('number')
        expect(typeof status.name).toBe('string')
        expect(typeof status.description).toBe('string')
        expect(['1xx', '2xx', '3xx', '4xx', '5xx']).toContain(status.category)
        expect(status.name.length).toBeGreaterThan(0)
        expect(status.description.length).toBeGreaterThan(0)
      })
    })

    it('should categorize statuses correctly', () => {
      const statuses = getHttpStatuses()

      statuses.forEach((status) => {
        if (status.code >= 100 && status.code < 200) {
          expect(status.category).toBe('1xx')
        } else if (status.code >= 200 && status.code < 300) {
          expect(status.category).toBe('2xx')
        } else if (status.code >= 300 && status.code < 400) {
          expect(status.category).toBe('3xx')
        } else if (status.code >= 400 && status.code < 500) {
          expect(status.category).toBe('4xx')
        } else if (status.code >= 500 && status.code < 600) {
          expect(status.category).toBe('5xx')
        }
      })
    })

    it('should return status 200 with correct data', () => {
      const statuses = getHttpStatuses()
      const status200 = statuses.find((s) => s.code === 200)

      expect(status200).toBeDefined()
      expect(status200!.name).toBe('OK')
      expect(status200!.category).toBe('2xx')
    })

    it('should return status 404 with correct data', () => {
      const statuses = getHttpStatuses()
      const status404 = statuses.find((s) => s.code === 404)

      expect(status404).toBeDefined()
      expect(status404!.name).toBe('Not Found')
      expect(status404!.category).toBe('4xx')
    })
  })

  describe('searchHttpStatuses', () => {
    it('should return all statuses when query is empty', () => {
      const all = getHttpStatuses()
      const result = searchHttpStatuses('')

      expect(result.length).toBe(all.length)
    })

    it('should filter by code number', () => {
      const result = searchHttpStatuses('200')

      expect(result.length).toBeGreaterThan(0)
      result.forEach((status) => {
        expect(status.code.toString()).toContain('200')
      })
    })

    it('should filter by name', () => {
      const result = searchHttpStatuses('Not Found')

      expect(result.length).toBeGreaterThan(0)
      expect(result.some((s) => s.code === 404)).toBe(true)
    })

    it('should search case-insensitively', () => {
      const result1 = searchHttpStatuses('not found')
      const result2 = searchHttpStatuses('NOT FOUND')
      const result3 = searchHttpStatuses('Not Found')

      expect(result1.length).toBe(result2.length)
      expect(result1.length).toBe(result3.length)
    })

    it('should return empty array for no matches', () => {
      const result = searchHttpStatuses('xyzzy-no-match-999')
      expect(result).toEqual([])
    })

    it('should filter by partial code match', () => {
      const result = searchHttpStatuses('40')

      expect(result.length).toBeGreaterThan(0)
      result.forEach((status) => {
        expect(status.code.toString()).toContain('40')
      })
    })
  })

  describe('getHttpStatusByCode', () => {
    it('should return status for valid code', () => {
      const status = getHttpStatusByCode(200)

      expect(status).toBeDefined()
      expect(status!.code).toBe(200)
      expect(status!.name).toBe('OK')
    })

    it('should return undefined for unknown code', () => {
      const status = getHttpStatusByCode(999)
      expect(status).toBeUndefined()
    })

    it('should return correct status for 404', () => {
      const status = getHttpStatusByCode(404)

      expect(status).toBeDefined()
      expect(status!.name).toBe('Not Found')
      expect(status!.category).toBe('4xx')
    })
  })

  describe('HttpStatus type', () => {
    it('should have correct type shape', () => {
      const status: HttpStatus = {
        code: 200,
        name: 'OK',
        description: 'Request succeeded',
        category: '2xx',
      }

      expect(status.code).toBe(200)
      expect(status.category).toBe('2xx')
    })
  })
})
