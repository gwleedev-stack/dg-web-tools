/**
 * URL Parser tests
 *
 * @MX:NOTE - URL 파싱 및 빌딩, URL API 사용
 * @MX:ANCHOR - SPEC-TOOLS-002: URL 파서/빌더 기능
 * @MX:REASON - URL 구성 요소 분석 및 편집 필요
 */
import { describe, expect, it } from 'vitest'
import {
  parseURL,
  buildURL,
  type URLComponents,
} from '@/lib/tools/url-parser'

describe('URL Parser', () => {
  describe('parseURL', () => {
    it('should parse complete URL', () => {
      const url = 'https://example.com:8080/path/to/resource?query=value#hash'
      const result = parseURL(url)

      expect(result).toEqual({
        protocol: 'https:',
        hostname: 'example.com',
        port: '8080',
        pathname: '/path/to/resource',
        search: '?query=value',
        hash: '#hash',
        searchParams: { query: 'value' },
      })
    })

    it('should parse URL without port', () => {
      const url = 'https://example.com/path'
      const result = parseURL(url)

      expect(result).toEqual({
        protocol: 'https:',
        hostname: 'example.com',
        port: '',
        pathname: '/path',
        search: '',
        hash: '',
        searchParams: {},
      })
    })

    it('should parse URL with multiple query params', () => {
      const url = 'https://example.com/path?key1=value1&key2=value2'
      const result = parseURL(url)

      expect(result.searchParams).toEqual({
        key1: 'value1',
        key2: 'value2',
      })
    })

    it('should handle empty string', () => {
      const result = parseURL('')
      expect(result).toEqual({
        protocol: '',
        hostname: '',
        port: '',
        pathname: '',
        search: '',
        hash: '',
        searchParams: {},
      })
    })

    it('should handle invalid URL', () => {
      const result = parseURL('not a valid url')
      expect(result).toEqual({
        protocol: '',
        hostname: '',
        port: '',
        pathname: '',
        search: '',
        hash: '',
        searchParams: {},
      })
    })
  })

  describe('buildURL', () => {
    it('should build URL from components', () => {
      const components: URLComponents = {
        protocol: 'https:',
        hostname: 'example.com',
        port: '8080',
        pathname: '/path',
        search: '?query=value',
        hash: '#hash',
        searchParams: {},
      }

      const result = buildURL(components)
      expect(result).toBe('https://example.com:8080/path?query=value#hash')
    })

    it('should build URL without optional components', () => {
      const components: URLComponents = {
        protocol: 'https:',
        hostname: 'example.com',
        port: '',
        pathname: '/path',
        search: '',
        hash: '',
        searchParams: {},
      }

      const result = buildURL(components)
      expect(result).toBe('https://example.com/path')
    })

    it('should build URL from searchParams', () => {
      const components: URLComponents = {
        protocol: 'https:',
        hostname: 'example.com',
        port: '',
        pathname: '/path',
        search: '',
        hash: '',
        searchParams: { key1: 'value1', key2: 'value2' },
      }

      const result = buildURL(components)
      expect(result).toBe('https://example.com/path?key1=value1&key2=value2')
    })

    it('should handle empty components', () => {
      const components: URLComponents = {
        protocol: '',
        hostname: '',
        port: '',
        pathname: '',
        search: '',
        hash: '',
        searchParams: {},
      }

      const result = buildURL(components)
      expect(result).toBe('')
    })
  })
})
