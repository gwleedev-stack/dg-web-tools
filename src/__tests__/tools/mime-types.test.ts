/**
 * MIME 타입 레퍼런스 테스트
 *
 * @MX:NOTE - MIME 타입 데이터 및 검색 기능 테스트
 * @MX:ANCHOR - SPEC-TOOLS-002: MIME 타입 레퍼런스
 * @MX:REASON - MIME 타입 데이터 정확성 및 검색 기능 검증
 */
import { describe, expect, it } from 'vitest'
import {
  getMimeTypes,
  searchMimeTypes,
  getMimeTypeByExtension,
  type MimeType,
} from '@/lib/tools/mime-types'

describe('MIME Type Reference', () => {
  describe('getMimeTypes', () => {
    it('should return an array of MIME types', () => {
      const mimeTypes = getMimeTypes()
      expect(Array.isArray(mimeTypes)).toBe(true)
      expect(mimeTypes.length).toBeGreaterThan(0)
    })

    it('should include required MIME types', () => {
      const mimeTypes = getMimeTypes()
      const types = mimeTypes.map((m) => m.mimeType)

      expect(types).toContain('text/html')
      expect(types).toContain('text/css')
      expect(types).toContain('text/javascript')
      expect(types).toContain('application/json')
      expect(types).toContain('image/jpeg')
      expect(types).toContain('image/png')
      expect(types).toContain('image/svg+xml')
      expect(types).toContain('audio/mpeg')
      expect(types).toContain('video/mp4')
      expect(types).toContain('application/pdf')
    })

    it('should have correct structure for each MIME type', () => {
      const mimeTypes = getMimeTypes()

      mimeTypes.forEach((mimeType) => {
        expect(typeof mimeType.mimeType).toBe('string')
        expect(Array.isArray(mimeType.extensions)).toBe(true)
        expect(typeof mimeType.description).toBe('string')
        expect(['text', 'image', 'audio', 'video', 'application']).toContain(mimeType.category)
        expect(mimeType.mimeType.length).toBeGreaterThan(0)
        // 일부 MIME 타입(예: multipart/form-data)은 파일 확장자가 없을 수 있음
        expect(mimeType.description.length).toBeGreaterThan(0)
      })
    })

    it('should categorize MIME types correctly', () => {
      const mimeTypes = getMimeTypes()

      mimeTypes.forEach((mimeType) => {
        if (mimeType.mimeType.startsWith('text/')) {
          expect(mimeType.category).toBe('text')
        } else if (mimeType.mimeType.startsWith('image/')) {
          expect(mimeType.category).toBe('image')
        } else if (mimeType.mimeType.startsWith('audio/')) {
          expect(mimeType.category).toBe('audio')
        } else if (mimeType.mimeType.startsWith('video/')) {
          expect(mimeType.category).toBe('video')
        } else if (mimeType.mimeType.startsWith('application/')) {
          expect(mimeType.category).toBe('application')
        }
      })
    })

    it('should have text/html with .html extension', () => {
      const mimeTypes = getMimeTypes()
      const html = mimeTypes.find((m) => m.mimeType === 'text/html')

      expect(html).toBeDefined()
      expect(html!.extensions).toContain('.html')
      expect(html!.category).toBe('text')
    })

    it('should have application/json with .json extension', () => {
      const mimeTypes = getMimeTypes()
      const json = mimeTypes.find((m) => m.mimeType === 'application/json')

      expect(json).toBeDefined()
      expect(json!.extensions).toContain('.json')
      expect(json!.category).toBe('application')
    })

    it('should have image/png with .png extension', () => {
      const mimeTypes = getMimeTypes()
      const png = mimeTypes.find((m) => m.mimeType === 'image/png')

      expect(png).toBeDefined()
      expect(png!.extensions).toContain('.png')
      expect(png!.category).toBe('image')
    })
  })

  describe('searchMimeTypes', () => {
    it('should return all MIME types when query is empty', () => {
      const all = getMimeTypes()
      const result = searchMimeTypes('')

      expect(result.length).toBe(all.length)
    })

    it('should filter by MIME type string', () => {
      const result = searchMimeTypes('application/json')

      expect(result.length).toBeGreaterThan(0)
      expect(result.some((m) => m.mimeType === 'application/json')).toBe(true)
    })

    it('should filter by extension', () => {
      const result = searchMimeTypes('.html')

      expect(result.length).toBeGreaterThan(0)
      expect(result.some((m) => m.extensions.includes('.html'))).toBe(true)
    })

    it('should search case-insensitively', () => {
      const result1 = searchMimeTypes('json')
      const result2 = searchMimeTypes('JSON')

      expect(result1.length).toBe(result2.length)
    })

    it('should return empty array for no matches', () => {
      const result = searchMimeTypes('xyzzy-no-match-type')
      expect(result).toEqual([])
    })

    it('should filter by partial MIME type match', () => {
      const result = searchMimeTypes('image')

      expect(result.length).toBeGreaterThan(0)
      result.forEach((mimeType) => {
        expect(mimeType.mimeType).toContain('image')
      })
    })

    it('should filter by extension without dot', () => {
      const result = searchMimeTypes('pdf')

      expect(result.length).toBeGreaterThan(0)
      expect(result.some((m) => m.mimeType === 'application/pdf')).toBe(true)
    })
  })

  describe('getMimeTypeByExtension', () => {
    it('should return MIME type for valid extension with dot', () => {
      const result = getMimeTypeByExtension('.html')

      expect(result).toBeDefined()
      expect(result!.mimeType).toBe('text/html')
    })

    it('should return MIME type for valid extension without dot', () => {
      const result = getMimeTypeByExtension('html')

      expect(result).toBeDefined()
      expect(result!.mimeType).toBe('text/html')
    })

    it('should return undefined for unknown extension', () => {
      const result = getMimeTypeByExtension('.xyzzy')
      expect(result).toBeUndefined()
    })

    it('should return correct MIME type for .json', () => {
      const result = getMimeTypeByExtension('.json')

      expect(result).toBeDefined()
      expect(result!.mimeType).toBe('application/json')
    })

    it('should be case-insensitive for extension lookup', () => {
      const result1 = getMimeTypeByExtension('.HTML')
      const result2 = getMimeTypeByExtension('.html')

      expect(result1?.mimeType).toBe(result2?.mimeType)
    })
  })

  describe('MimeType type', () => {
    it('should have correct type shape', () => {
      const mimeType: MimeType = {
        mimeType: 'text/html',
        extensions: ['.html', '.htm'],
        description: 'HTML Document',
        category: 'text',
      }

      expect(mimeType.mimeType).toBe('text/html')
      expect(mimeType.category).toBe('text')
    })
  })
})
