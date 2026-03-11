/**
 * String Escape tests
 *
 * @MX:NOTE - HTML, JavaScript, SQL 이스케이프/언이스케이프
 * @MX:ANCHOR - SPEC-TOOLS-002: 문자 이스케이프 기능
 * @MX:REASON - 다양한 형식의 문자 이스케이프 변환 필요
 */
import { describe, expect, it } from 'vitest'
import {
  escapeHTML,
  unescapeHTML,
  escapeJavaScript,
  unescapeJavaScript,
  escapeSQL,
  unescapeSQL,
} from '@/lib/tools/string-escape'

describe('String Escape', () => {
  describe('HTML Escape/Unescape', () => {
    it('should escape HTML special characters', () => {
      expect(escapeHTML('<div>test</div>')).toBe('&lt;div&gt;test&lt;/div&gt;')
    })

    it('should escape quotes', () => {
      expect(escapeHTML('"test"')).toBe('&quot;test&quot;')
      expect(escapeHTML("'test'")).toBe('&#39;test&#39;')
    })

    it('should escape ampersand', () => {
      expect(escapeHTML('a & b')).toBe('a &amp; b')
    })

    it('should unescape HTML entities', () => {
      expect(unescapeHTML('&lt;div&gt;test&lt;/div&gt;')).toBe('<div>test</div>')
    })

    it('should handle empty string', () => {
      expect(escapeHTML('')).toBe('')
      expect(unescapeHTML('')).toBe('')
    })
  })

  describe('JavaScript Escape/Unescape', () => {
    it('should escape special characters', () => {
      expect(escapeJavaScript("test 'quote'")).toBe("test \\'quote\\'")
    })

    it('should escape newlines', () => {
      expect(escapeJavaScript('test\nline')).toBe('test\\nline')
    })

    it('should escape backslashes', () => {
      expect(escapeJavaScript('test\\path')).toBe('test\\\\path')
    })

    it('should handle empty string', () => {
      expect(escapeJavaScript('')).toBe('')
      expect(unescapeJavaScript('')).toBe('')
    })
  })

  describe('SQL Escape/Unescape', () => {
    it('should escape single quotes', () => {
      expect(escapeSQL("O'Reilly")).toBe("O''Reilly")
    })

    it('should handle empty string', () => {
      expect(escapeSQL('')).toBe('')
    })

    it('should handle string without quotes', () => {
      expect(escapeSQL('test')).toBe('test')
    })
  })
})
